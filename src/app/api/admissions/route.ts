import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import { getCurrentSessionUser } from "@/lib/auth";
import { AdmissionEnquirySchema } from "@/lib/validations";

// POST: Public Admission Enquiry submission
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = AdmissionEnquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }

    const school = await resolveCurrentSchool();
    if (!school) {
      return NextResponse.json({ error: "School tenant not found" }, { status: 404 });
    }

    const enquiry = await prisma.admissionEnquiry.create({
      data: {
        schoolId: school.id,
        parentName: parsed.data.parentName.trim(),
        studentName: parsed.data.studentName.trim(),
        classApplied: parsed.data.classApplied,
        phone: parsed.data.phone.trim(),
        email: parsed.data.email?.trim() || null,
        prevSchool: parsed.data.prevSchool?.trim() || null,
        city: parsed.data.city || "Dewas",
        message: parsed.data.message?.trim() || null,
        status: "NEW",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Admission enquiry received successfully",
      data: enquiry,
    });
  } catch (error: any) {
    console.error("Admission Enquiry Submission Error:", error);
    return NextResponse.json(
      { error: "Failed to submit admission enquiry. Please try again." },
      { status: 500 }
    );
  }
}

// GET: Admin enquiries list (Protected)
export async function GET(req: NextRequest) {
  const session = await getCurrentSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const search = searchParams.get("search");

  const whereClause: any = { schoolId: session.schoolId };

  if (status && status !== "ALL") {
    whereClause.status = status;
  }

  if (search) {
    whereClause.OR = [
      { studentName: { contains: search } },
      { parentName: { contains: search } },
      { phone: { contains: search } },
      { classApplied: { contains: search } },
    ];
  }

  try {
    const enquiries = await prisma.admissionEnquiry.findMany({
      where: whereClause,
      orderBy: { createdAt: "desc" },
    });

    const stats = {
      total: await prisma.admissionEnquiry.count({ where: { schoolId: session.schoolId } }),
      new: await prisma.admissionEnquiry.count({ where: { schoolId: session.schoolId, status: "NEW" } }),
      contacted: await prisma.admissionEnquiry.count({ where: { schoolId: session.schoolId, status: "CONTACTED" } }),
      converted: await prisma.admissionEnquiry.count({ where: { schoolId: session.schoolId, status: "CONVERTED" } }),
    };

    return NextResponse.json({ enquiries, stats });
  } catch (error) {
    console.error("Error fetching enquiries:", error);
    return NextResponse.json({ error: "Failed to fetch enquiries" }, { status: 500 });
  }
}

// PATCH: Update enquiry status / notes (Protected)
export async function PATCH(req: NextRequest) {
  const session = await getCurrentSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { id, status, notes } = body;

    if (!id) {
      return NextResponse.json({ error: "Enquiry ID required" }, { status: 400 });
    }

    // Verify tenant ownership
    const existing = await prisma.admissionEnquiry.findFirst({
      where: { id, schoolId: session.schoolId },
    });

    if (!existing) {
      return NextResponse.json({ error: "Record not found or access denied" }, { status: 404 });
    }

    const updated = await prisma.admissionEnquiry.update({
      where: { id },
      data: {
        ...(status && { status }),
        ...(notes !== undefined && { notes }),
      },
    });

    return NextResponse.json({ success: true, enquiry: updated });
  } catch (error) {
    console.error("Error updating enquiry:", error);
    return NextResponse.json({ error: "Failed to update record" }, { status: 500 });
  }
}

