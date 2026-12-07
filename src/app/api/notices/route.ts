import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import { getCurrentSessionUser } from "@/lib/auth";
import { NoticeSchema } from "@/lib/validations";

export async function GET(req: NextRequest) {
  try {
    const school = await resolveCurrentSchool();
    if (!school) {
      return NextResponse.json({ notices: [] });
    }

    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");

    const where: any = {
      schoolId: school.id,
      isPublished: true,
    };

    if (category && category !== "All") {
      where.category = category;
    }

    const notices = await prisma.notice.findMany({
      where,
      include: { attachments: true },
      orderBy: [{ isPinned: "desc" }, { publishDate: "desc" }],
    });

    return NextResponse.json({ notices });
  } catch (error) {
    console.error("Error fetching notices:", error);
    return NextResponse.json({ error: "Failed to fetch notices" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await getCurrentSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = NoticeSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }

    const notice = await prisma.notice.create({
      data: {
        schoolId: session.schoolId,
        title: parsed.data.title,
        category: parsed.data.category,
        content: parsed.data.content,
        isPinned: parsed.data.isPinned,
        isPublished: parsed.data.isPublished,
        publishDate: new Date(),
        expiryDate: parsed.data.expiryDate ? new Date(parsed.data.expiryDate) : null,
      },
    });

    // Optional attachment
    if (body.attachmentUrl) {
      await prisma.noticeAttachment.create({
        data: {
          noticeId: notice.id,
          fileName: body.attachmentName || "Notice_Attachment.pdf",
          fileUrl: body.attachmentUrl,
          fileType: "pdf",
          fileSize: body.attachmentSize || "1.0 MB",
        },
      });
    }

    return NextResponse.json({ success: true, notice });
  } catch (error) {
    console.error("Error creating notice:", error);
    return NextResponse.json({ error: "Failed to create notice" }, { status: 500 });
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
    return NextResponse.json({ error: "Notice ID required" }, { status: 400 });
  }

  try {
    await prisma.notice.deleteMany({
      where: { id, schoolId: session.schoolId },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting notice:", error);
    return NextResponse.json({ error: "Failed to delete notice" }, { status: 500 });
  }
}

