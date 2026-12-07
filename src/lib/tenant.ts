import { headers } from "next/headers";
import prisma from "./prisma";

export async function resolveCurrentSchool(customSlug?: string) {
  try {
    // 1. If explicit slug passed (e.g. from route params)
    if (customSlug) {
      const school = await prisma.school.findUnique({
        where: { slug: customSlug },
        include: {
          seoSettings: true,
        },
      });
      if (school && school.isActive) return school;
    }

    // 2. Resolve via Host domain
    const headersList = headers();
    const host = headersList.get("host")?.toLowerCase() || "";
    const cleanHost = host.split(":")[0]; // Strip port

    if (cleanHost && cleanHost !== "localhost" && cleanHost !== "127.0.0.1") {
      const domainRecord = await prisma.schoolDomain.findUnique({
        where: { domain: cleanHost },
        include: {
          school: {
            include: { seoSettings: true },
          },
        },
      });
      if (domainRecord && domainRecord.school.isActive) {
        return domainRecord.school;
      }
    }

    // 3. Fallback to default configured school slug
    const defaultSlug = process.env.DEFAULT_SCHOOL_SLUG || "excellence-dewas";
    const defaultSchool = await prisma.school.findUnique({
      where: { slug: defaultSlug },
      include: {
        seoSettings: true,
      },
    });

    if (defaultSchool) return defaultSchool;

    // 4. Fallback to first available school
    return await prisma.school.findFirst({
      where: { isActive: true },
      include: { seoSettings: true },
    });
  } catch (error) {
    console.error("Error resolving school tenant:", error);
    return null;
  }
}

