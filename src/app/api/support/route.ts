import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { tableId } = await req.json();

    if (!tableId) {
      return NextResponse.json({ error: "Missing tableId" }, { status: 400 });
    }

    const table = await prisma.table.findUnique({ where: { id: tableId } });
    if (!table) {
      return NextResponse.json({ error: "Table not found" }, { status: 404 });
    }

    const availableMentors = await prisma.mentor.findMany({
      where: { status: "AVAILABLE" },
    });

    if (availableMentors.length === 0) {
      // Create ticket but unassigned
      const ticket = await prisma.supportTicket.create({
        data: {
          tableId,
          status: "OPEN",
        },
      });
      return NextResponse.json({
        ticket,
        message: "Ticket created but no mentors currently available.",
      });
    }

    // Find nearest mentor
    let nearestMentor = availableMentors[0];
    let minDistance = Infinity;

    for (const mentor of availableMentors) {
      const dist = Math.sqrt(
        Math.pow(mentor.lastKnownLocationX - table.locationX, 2) +
          Math.pow(mentor.lastKnownLocationY - table.locationY, 2)
      );
      if (dist < minDistance) {
        minDistance = dist;
        nearestMentor = mentor;
      }
    }

    // Create ticket and assign mentor
    const ticket = await prisma.supportTicket.create({
      data: {
        tableId,
        mentorId: nearestMentor.id,
        status: "IN_PROGRESS",
      },
    });

    // Optionally mark mentor as busy (so they don't get double assigned)
    await prisma.mentor.update({
      where: { id: nearestMentor.id },
      data: { status: "BUSY" },
    });

    return NextResponse.json({
      ticket,
      mentor: nearestMentor,
      message: `Mentor ${nearestMentor.name} dispatched!`,
    });
  } catch (error) {
    console.error("Support API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
