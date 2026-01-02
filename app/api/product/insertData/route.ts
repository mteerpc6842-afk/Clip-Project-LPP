import { prisma } from '@/app/src/lib/prisma';
import { NextResponse } from 'next/server';
import { ItemsJSON, SpecificationsJSON } from '@/app/src/constants/insertbyInterface';

interface ProductFilters {
  item_name?: { contains: string };
  project_name?: { contains: string };
  make?: { contains: string };
  model?: { contains: string };
  category?: { contains: string };
  purchase_date?: { gte: Date; lte: Date };
}



export type InsertDataRequestBody = {
  itemsJSONOutput: ItemsJSON;
  specificationsJSONOutput: SpecificationsJSON;
};

export async function POST(req: Request) {
  try {
    const body: InsertDataRequestBody = await req.json();
    const { itemsJSONOutput, specificationsJSONOutput } = body;

    const specMap: Record<string, string[]> = {};

    for (const spec of specificationsJSONOutput) {
      const key = spec.item_name ?? '';
      if (!key) continue;
      if (!specMap[key]) specMap[key] = [];
      specMap[key].push(spec.specification);
    }

    await prisma.$transaction(async (tx) => {
      for (const item of itemsJSONOutput) {
        const itemKey = item.item_name ?? '';
        await tx.product.create({
          data: {
            project_name: item.project_name,
            purchase_date: new Date(item.date),
            vendor_name: item.vendor_name,
            user_center: item.user_center,
            item_name: item.item_name,
            make: item.make,
            model: item.model,
            category: item.category,
            price: item.price,
            quantity: item.quantity,
            currency: item.currency,
            gst:item.gst,
            specifications: {
              create: (specMap[itemKey] ?? []).map((specification) => ({
                specification,
              })),
            },
          },
        });
      }
    });

    return NextResponse.json({ message: 'Data inserted successfully' }, { status: 200 });
  } catch (error) {
    console.error('[INSERT_DATA_ERROR]', error);
    return NextResponse.json({ error: 'Failed to insert data' }, { status: 500 });
  }
}

