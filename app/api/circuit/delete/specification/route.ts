import { prisma } from "@/app/src/lib/prisma";
import { NextResponse } from "next/server";

export async function DELETE(req: Request) {
  try {
    const { spec_id } = await req.json();

    if (!spec_id) {
      return NextResponse.json(
        { error: "spec_id is required" },
        { status: 400 }
      );
    }

    await prisma.leaseCircuitSpecification.delete({
      where: { id: Number(spec_id) },
    });

    return NextResponse.json(
      { message: "Lease circuit specification deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("[DELETE_LEASE_CIRCUIT_SPEC_ERROR]", error);
    return NextResponse.json(
      { error: "Failed to delete lease circuit specification" },
      { status: 500 }
    );
  }
}
