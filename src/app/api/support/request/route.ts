import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { tableId } = await req.json();

    if (!tableId) {
      return NextResponse.json({ error: "Missing tableId" }, { status: 400 });
    }

    // 1. Get Table coordinates
    const table = await prisma.table.findUnique({
      where: { id: tableId },
    });

    if (!table) {
      return NextResponse.json({ error: "Table not found" }, { status: 404 });
    }

    // 2. Find nearest available mentor
    const availableMentors = await prisma.mentor.findMany({
      where: { status: "AVAILABLE" },
    });

    if (availableMentors.length === 0) {
      return NextResponse.json({ error: "No available mentors" }, { status: 503 });
    }

    let nearestMentor = null;
    let minDistance = Infinity;

    for (const mentor of availableMentors) {
      const distance = Math.sqrt(
        Math.pow(mentor.lastKnownLocationX - table.locationX, 2) +
        Math.pow(mentor.lastKnownLocationY - table.locationY, 2)
      );

      if (distance < minDistance) {
        minDistance = distance;
        nearestMentor = mentor;
      }
    }

    if (!nearestMentor) {
      return NextResponse.json({ error: "Could not determine nearest mentor" }, { status: 500 });
    }

    // 3. Create Support Ticket and update mentor status
    const ticket = await prisma.supportTicket.create({
      data: {
        tableId: table.id,
        mentorId: nearestMentor.id,
        status: "OPEN",
      },
      include: {
        mentor: true,
        table: true,
      }
    });

    await prisma.mentor.update({
      where: { id: nearestMentor.id },
      data: { status: "BUSY" },
    });

    return NextResponse.json({ success: true, ticket });
  } catch (error: any) {
    console.error("Support request error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
