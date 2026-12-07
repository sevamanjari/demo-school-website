import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import { getCurrentSessionUser, requireRole } from "@/lib/auth";

export async function GET() {
  try {
    const school = await resolveCurrentSchool();
    if (!school) {
      return NextResponse.json({ categories: [] });
    }

    const categories = await prisma.disclosureCategory.findMany({
      where: { schoolId: school.id },
      include: {
        records: {
          include: { documents: true },
          orderBy: { sectionCode: "asc" },
        },
      },
      orderBy: { order: "asc" },
    });

    return NextResponse.json({
      school: {
        name: school.name,
        code: school.code,
        affiliationNumber: school.affiliationNumber,
        diseCode: school.diseCode,
      },
      categories,
    });
  } catch (error) {
    console.error("Error fetching disclosures:", error);
    return NextResponse.json({ error: "Failed to fetch disclosures" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getCurrentSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!requireRole(session.role, ["SUPER_ADMIN", "SCHOOL_ADMIN", "DISCLOSURE_MANAGER"])) {
    return NextResponse.json({ error: "Insufficient permissions for disclosure management" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { recordId, contentJson, notes, status } = body;

    if (!recordId) {
      return NextResponse.json({ error: "Record ID required" }, { status: 400 });
    }

    // Verify tenant
    const record = await prisma.disclosureRecord.findFirst({
      where: { id: recordId, schoolId: session.schoolId },
    });

    if (!record) {
      return NextResponse.json({ error: "Record not found or unauthorized" }, { status: 404 });
    }

    const updated = await prisma.disclosureRecord.update({
      where: { id: recordId },
      data: {
        ...(contentJson && { contentJson: typeof contentJson === "string" ? contentJson : JSON.stringify(contentJson) }),
        ...(notes !== undefined && { notes }),
        ...(status && { status }),
        lastUpdated: new Date(),
      },
    });

    return NextResponse.json({ success: true, record: updated });
  } catch (error) {
    console.error("Error updating disclosure record:", error);
    return NextResponse.json({ error: "Failed to update record" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await getCurrentSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { recordId, documentName, fileUrl, issuedBy, validUntil } = body;

    if (!recordId || !documentName || !fileUrl) {
      return NextResponse.json({ error: "Missing required document attributes" }, { status: 400 });
    }

    const doc = await prisma.disclosureDocument.create({
      data: {
        recordId,
        documentName,
        fileUrl,
        issuedBy: issuedBy || "Govt Authority / MPBSE",
        validUntil: validUntil ? new Date(validUntil) : null,
        isVerified: true,
      },
    });

    return NextResponse.json({ success: true, document: doc });
  } catch (error) {
    console.error("Error attaching disclosure document:", error);
    return NextResponse.json({ error: "Failed to attach document" }, { status: 500 });
  }
}

