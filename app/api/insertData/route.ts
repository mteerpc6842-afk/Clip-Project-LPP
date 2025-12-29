import {prisma} from '../../src/lib/prisma'
import { NextResponse } from 'next/server';
import { ItemsJSON,SpecificationsJSON } from '@/app/src/constants/insertbyInterface';

export type InsertDataRequestBody = {
    itemsJSONOutput: ItemsJSON;
    specificationsJSONOutput: SpecificationsJSON;
  };
  

export async function POST(req: Request) {
  try {
    const body: InsertDataRequestBody = await req.json();

    const { itemsJSONOutput, specificationsJSONOutput } = body;
    console.log(body)

    /* -------------------- */
    /* Group specifications by item_name */
    /* -------------------- */

    const specMap: Record<string, string[]> = {};

    for (const spec of specificationsJSONOutput) {
      if (!specMap[spec.item_name]) {
        specMap[spec.item_name] = [];
      }
      specMap[spec.item_name].push(spec.specification);
    }

    /* -------------------- */
    /* Transaction insert */
    /* -------------------- */

    await prisma.$transaction(async (tx) => {
      for (const item of itemsJSONOutput) {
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
            specifications: {
              create: (specMap[item.item_name] ?? []).map(
                (specification) => ({
                  specification,
                })
              ),
            },
          },
        });
      }
    });

    return NextResponse.json(
      { message: 'Data inserted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('[INSERT_DATA_ERROR]', error);
    return NextResponse.json(
      { error: 'Failed to insert data' },
      { status: 500 }
    );
  }
}




export async function GET() {
  try {
    /* -------------------- */
    /* Fetch products with specifications */
    /* -------------------- */

    const products = await prisma.product.findMany({
      include: {
        specifications: true,
      },
      orderBy: {
        created_at: 'asc',
      },
    });

    /* -------------------- */
    /* Transform to required JSON shape */
    /* -------------------- */

    const itemsJSONOutput: ItemsJSON = products.map((product) => ({
      project_name: product.project_name,
      date: product.purchase_date.toISOString().split('T')[0],
      vendor_name: product.vendor_name ?? '',
      item_name: product.item_name,
      make: product.make ?? '',
      model: product.model ?? '',
      category: product.category ?? '',
      price: Number(product.price ?? 0),
      quantity: product.quantity ?? 0,
      currency: product.currency ?? '',
    }));

    const specificationsJSONOutput: SpecificationsJSON = products.flatMap(
      (product) =>
        product.specifications.map((spec) => ({
          item_name: product.item_name,
          specification: spec.specification,
        }))
    );

    /* -------------------- */
    /* Response */
    /* -------------------- */

    return NextResponse.json(
      {
        itemsJSONOutput,
        specificationsJSONOutput,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[GET_INSERT_DATA_ERROR]', error);
    return NextResponse.json(
      { error: 'Failed to fetch data' },
      { status: 500 }
    );
  }
}
