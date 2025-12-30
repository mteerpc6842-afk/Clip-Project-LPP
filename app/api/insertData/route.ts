import { prisma } from '../../src/lib/prisma';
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

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const item_name = searchParams.get("item_name");
    const year = searchParams.get("year");
    const project_name = searchParams.get("project_name");
    const make = searchParams.get("make");
    const model = searchParams.get("model");
    const category = searchParams.get("category");

 
    const where: ProductFilters = {};
    if (item_name) {
      where.item_name = {
        contains: item_name,
      };
    }
    
    if (project_name) {
      where.project_name = {
        contains: project_name,
      };
    }
    
    if (make) {
      where.make = {
        contains: make,
      };
    }
    
    if (model) {
      where.model = {
        contains: model,
      };
    }
    
    if (category) {
      where.category = {
        contains: category,
      };
    }
    
    if (year) {
      const start = new Date(`${year}-01-01`);
      const end = new Date(`${year}-12-31`);

      where.purchase_date = {
        gte: start,
        lte: end,
      };
    }

    const products = await prisma.product.findMany({
      where,
      include: {
        specifications: true,
      },
      orderBy: {
        created_at: "asc",
      },
    });

    const itemsJSONOutput = products.map((product) => ({
      item_id: product.id,
      project_name: product.project_name,
      date: product.purchase_date.toISOString().split("T")[0],
      vendor_name: product.vendor_name ?? "",
      item_name: product.item_name,
      make: product.make ?? "",
      model: product.model ?? "",
      category: product.category ?? "",
      price: Number(product.price ?? 0),
      quantity: product.quantity ?? 0,
      gst: Number(product.gst ?? 0),
      currency: product.currency ?? "",
    }));

    const specificationsJSONOutput = products.flatMap((product) =>
      product.specifications.map((spec) => ({
        spec_id: spec.id,
        item_id: product.id,
        item_name: product.item_name ?? undefined,
        specification: spec.specification,
      }))
    );

    return NextResponse.json(
      { itemsJSONOutput, specificationsJSONOutput },
      { status: 200 }
    );
  } catch (error) {
    console.error("[GET_INSERT_DATA_ERROR]", error);
    return NextResponse.json(
      { error: "Failed to fetch data" },
      { status: 500 }
    );
  }
}

