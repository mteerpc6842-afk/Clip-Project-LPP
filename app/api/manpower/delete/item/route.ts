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

    await prisma.manpower.delete({
      where: { id: Number(item_id) },
    });

    return NextResponse.json(
      { message: "Manpower record deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("[DELETE_MANPOWER_ERROR]", error);
    return NextResponse.json(
      { error: "Failed to delete manpower record" },
      { status: 500 }
    );
  }
}
