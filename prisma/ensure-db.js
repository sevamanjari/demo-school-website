const { execSync } = require("child_process");
const { PrismaClient } = require("@prisma/client");

/**
 * Ensures the SQLite database schema and initial demo seed data exist
 * before Next.js starts on ephemeral environments like Render Free Tier.
 */
async function ensureDatabase() {
  const prisma = new PrismaClient();
  let needsInit = false;

  try {
    const schoolCount = await prisma.school.count();
    if (schoolCount === 0) {
      needsInit = true;
    }
  } catch (error) {
    // Missing SQLite file or uninitialized tables
    needsInit = true;
  } finally {
    await prisma.$disconnect();
  }

  if (!needsInit) {
    console.log("Database already initialized with demo data.");
    return;
  }

  console.log("Initializing database schema and seeding demo data...");
  execSync("npx --no-install prisma db push --skip-generate", { stdio: "inherit" });
  execSync("node prisma/seed.js", { stdio: "inherit" });
  console.log("Database initialization complete.");
}

ensureDatabase().catch((err) => {
  console.error("Failed to initialize database on startup:", err);
  process.exit(1);
});
