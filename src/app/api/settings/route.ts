import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import { getCurrentSessionUser, requireRole } from "@/lib/auth";

export async function GET() {
  try {
    const school = await resolveCurrentSchool();
    if (!school) {
      return NextResponse.json({ error: "School not found" }, { status: 404 });
    }
    return NextResponse.json({ school });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getCurrentSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!requireRole(session.role, ["SUPER_ADMIN", "SCHOOL_ADMIN"])) {
    return NextResponse.json({ error: "Insufficient permissions" }, { status: 403 });
  }

  try {
    const body = await req.json();

    const updated = await prisma.school.update({
      where: { id: session.schoolId },
      data: {
        name: body.name,
        tagline: body.tagline,
        affiliationNumber: body.affiliationNumber,
        code: body.code,
        diseCode: body.diseCode,
        principalName: body.principalName,
        principalMessage: body.principalMessage,
        address: body.address,
        phonePrimary: body.phonePrimary,
        phoneSecondary: body.phoneSecondary,
        email: body.email,
        primaryColor: body.primaryColor,
        accentColor: body.accentColor,
        secondaryColor: body.secondaryColor,
        heroTitle: body.heroTitle,
        heroSubtitle: body.heroSubtitle,
      },
    });

    return NextResponse.json({ success: true, school: updated });
  } catch (error) {
    console.error("Error updating settings:", error);
    return NextResponse.json({ error: "Failed to update school settings" }, { status: 500 });
  }
}

