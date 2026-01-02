import { prisma } from "@/app/src/lib/prisma";
import { NextResponse } from "next/server";

export async function DELETE(req: Request) {
  try {
    const { item_id } = await req.json();

    if (!item_id) {
      return NextResponse.json(
        { error: "item_id is required" },
        { status: 400 }
      );
    }

    await prisma.$transaction(async (tx) => {
      // Delete lease circuit specifications first
      await tx.leaseCircuitSpecification.deleteMany({
        where: { lease_circuit_id: Number(item_id) },
      });

      // Delete lease circuit
      await tx.leaseCircuit.delete({
        where: { id: Number(item_id) },
      });
    });

    return NextResponse.json(
      { message: "Lease circuit and specifications deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("[DELETE_LEASE_CIRCUIT_ERROR]", error);
    return NextResponse.json(
      { error: "Failed to delete lease circuit" },
      { status: 500 }
    );
  }
}
