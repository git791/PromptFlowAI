export const dynamic = "force-dynamic";

import HomeClient from "@/components/HomeClient";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function Home() {
  const tables = await prisma.table.findMany({
    orderBy: { name: 'asc' }
  });

  // Map to the format VenueMap expects
  const mappedTables = tables.map((t) => ({
    id: t.id,
    name: t.name,
    x: t.locationX,
    y: t.locationY,
  }));

  return <HomeClient tables={mappedTables} />;
}
