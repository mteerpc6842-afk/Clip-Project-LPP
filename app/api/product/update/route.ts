import { prisma } from "../../../src/lib/prisma";
import { NextResponse } from "next/server";
import {
  ItemsJSON,
  SpecificationsJSON,
} from "@/app/src/constants/insertbyInterface";

type UpdateDataRequestBody = {
  itemsJSONOutput: ItemsJSON;
  specificationsJSONOutput: SpecificationsJSON;
};


export async function PUT(req: Request) {
  try {
    const body: UpdateDataRequestBody = await req.json();
    const { itemsJSONOutput, specificationsJSONOutput } = body;
    console.log(itemsJSONOutput)
    console.log("this was items")
    console.log(specificationsJSONOutput)

    await prisma.$transaction(async (tx) => {
      for (const item of itemsJSONOutput) {
        let productId: number;

        // ---------- PRODUCT ----------
        if (item.item_id) {
          const updated = await tx.product.update({
            where: { id: Number(item.item_id) },
            data: {
              project_name: item.project_name,
              purchase_date: new Date(item.date),
              vendor_name: item.vendor_name,
              user_center: item.user_center,
              file_name:item.file_name,
              item_name: item.item_name,
              make: item.make,
              model: item.model,
              category: item.category,
              price: item.price,
              quantity: item.quantity,
              gst:item.gst,
              currency: item.currency,
            },
          });
          productId = updated.id;
        } else {
          const created = await tx.product.create({
            data: {
              project_name: item.project_name,
              purchase_date: new Date(item.date),
              vendor_name: item.vendor_name,
              item_name: item.item_name,
              user_center: item.user_center,
              make: item.make,
              model: item.model,
              category: item.category,
              file_name:item.file_name,
              price: item.price,
              quantity: item.quantity,
              gst:item.gst,
              currency: item.currency,
            },
          });
          productId = created.id;
        }

        // ---------- SPECIFICATIONS ----------
        // Filter specs belonging to this item
        const itemSpecs = specificationsJSONOutput.filter(
          (s) => s.item_id === item.item_id || s.item_name === item.item_name
        );

        for (const spec of itemSpecs) {
          if (spec.spec_id) {
            // Update existing spec
            await tx.specification.update({
              where: { id: Number(spec.spec_id) },
              data: { specification: spec.specification },
            });
          } else {
            // Create new spec
            await tx.specification.create({
              data: {
                specification: spec.specification,
                product_id: productId,
              },
            });
          }
        }
      }
    });

    return NextResponse.json(
      { message: "Data updated successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("[UPDATE_DATA_ERROR]", error);
    return NextResponse.json(
      { error: "Failed to update data" },
      { status: 500 }
    );
  }
}
