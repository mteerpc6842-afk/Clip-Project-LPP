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
      // Delete specifications first
      await tx.specification.deleteMany({
        where: { product_id: Number(item_id) },
      });

      // Delete item
      await tx.product.delete({
        where: { id: Number(item_id) },
      });
    });

    return NextResponse.json(
      { message: "Item and specifications deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("[DELETE_ITEM_ERROR]", error);
    return NextResponse.json(
      { error: "Failed to delete item" },
      { status: 500 }
    );
  }
}
