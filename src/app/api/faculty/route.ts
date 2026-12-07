import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import { getCurrentSessionUser } from "@/lib/auth";
import { FacultySchema } from "@/lib/validations";

export async function GET() {
  try {
    const school = await resolveCurrentSchool();
    if (!school) {
      return NextResponse.json({ faculty: [] });
    }

    const faculty = await prisma.faculty.findMany({
      where: { schoolId: school.id, isPublished: true },
      orderBy: [{ order: "asc" }, { name: "asc" }],
    });

    return NextResponse.json({ faculty });
  } catch (error) {
    console.error("Error fetching faculty:", error);
    return NextResponse.json({ error: "Failed to fetch faculty" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await getCurrentSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = FacultySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }

    const member = await prisma.faculty.create({
      data: {
        schoolId: session.schoolId,
        name: parsed.data.name,
        designation: parsed.data.designation,
        department: parsed.data.department,
        qualification: parsed.data.qualification,
        subjects: parsed.data.subjects,
        photoUrl: parsed.data.photoUrl || null,
        experience: parsed.data.experience || null,
        email: parsed.data.email || null,
        phone: parsed.data.phone || null,
        order: parsed.data.order,
        isPublished: parsed.data.isPublished,
      },
    });

    return NextResponse.json({ success: true, faculty: member });
  } catch (error) {
    console.error("Error creating faculty:", error);
    return NextResponse.json({ error: "Failed to create faculty profile" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getCurrentSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "Faculty ID required" }, { status: 400 });
  }

  try {
    await prisma.faculty.deleteMany({
      where: { id, schoolId: session.schoolId },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting faculty:", error);
    return NextResponse.json({ error: "Failed to delete faculty" }, { status: 500 });
  }
}
