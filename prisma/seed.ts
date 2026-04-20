import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Seed Tables
  const tableData = [
    { id: "t1", name: "Table 1", locationX: 20, locationY: 30 },
    { id: "t2", name: "Table 2", locationX: 40, locationY: 30 },
    { id: "t3", name: "Table 3", locationX: 60, locationY: 30 },
    { id: "t4", name: "Table 4", locationX: 80, locationY: 30 },
    { id: "t5", name: "Table 5", locationX: 20, locationY: 70 },
    { id: "t6", name: "Table 6", locationX: 40, locationY: 70 },
    { id: "t7", name: "Table 7", locationX: 60, locationY: 70 },
    { id: "t8", name: "Table 8", locationX: 80, locationY: 70 },
  ];

  for (const t of tableData) {
    await prisma.table.upsert({
      where: { id: t.id },
      update: {},
      create: t,
    });
  }

  // Seed Mentors
  const mentorData = [
    {
      id: "m1",
      name: "Alice Hacker",
      email: "alice@example.com",
      status: "AVAILABLE",
      lastKnownLocationX: 10,
      lastKnownLocationY: 10,
    },
    {
      id: "m2",
      name: "Bob Builder",
      email: "bob@example.com",
      status: "AVAILABLE",
      lastKnownLocationX: 90,
      lastKnownLocationY: 90,
    },
  ];

  for (const m of mentorData) {
    await prisma.mentor.upsert({
      where: { id: m.id },
      update: {},
      create: m,
    });
  }

  console.log("Database sealed properly!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
