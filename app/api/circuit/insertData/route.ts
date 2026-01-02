import { NextResponse } from 'next/server';
import {
  LeaseCircuitItemsJSON,
  LeaseCircuitSpecificationsJSON,
} from '@/app/src/constants/LeaseCircuitInterface';
import { prisma } from '@/app/src/lib/prisma';

interface LeaseCircuitFilters {
  project_name?: { contains: string };
  vendor_name?: { contains: string };
  from_location?: { contains: string };
  to_location?: { contains: string };
  date?: { gte: Date; lte: Date };
}

export type InsertLeaseCircuitRequestBody = {
  itemsJSONOutput: LeaseCircuitItemsJSON;
  LeaseCircuitSpecificationsJSONOutput: LeaseCircuitSpecificationsJSON;
};

/* ============================
   POST : INSERT DATA
============================ */
export async function POST(req: Request) {
  try {
    const body: InsertLeaseCircuitRequestBody = await req.json();
    const {
      itemsJSONOutput,
      LeaseCircuitSpecificationsJSONOutput,
    } = body;

    console.log(itemsJSONOutput, LeaseCircuitSpecificationsJSONOutput); 
    /** Map specifications by to_location */
    const specMap: Record<string, string[]> = {};

    for (const spec of LeaseCircuitSpecificationsJSONOutput) {
      const key = spec.to_location ?? '';
      if (!key) continue;

      if (!specMap[key]) specMap[key] = [];
      specMap[key].push(spec.specification);
    }

    await prisma.$transaction(async (tx) => {
      for (const item of itemsJSONOutput) {
        const specsForLocation = specMap[item.to_location ?? ''] ?? [];

        await tx.leaseCircuit.create({
          data: {
            currency: item.currency ?? null,
            project_name: item.project_name,
            date: new Date(item.date),

            vendor_name: item.vendor_name ?? null,
            from_location: item.from_location ?? null,
            to_location: item.to_location,
            user_center:item.user_center,

            bandwidth: item.bandwidth ?? null,
            no_of_circuits: item.no_of_circuits ?? null,

            one_time_charges: item.one_time_charges?? null,
            annual_recurring_charges: item.annual_recurring_charges ??  null,
            gst: item.gst ?? null,
            mode_of_tender: item.mode_of_tender ?? null,

            specifications: {
              create: specsForLocation.map((specification) => ({
                specification,
              })),
            },
          },
        });
      }
    });

    return NextResponse.json(
      { message: 'Lease circuit data inserted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('[LEASE_CIRCUIT_INSERT_ERROR]', error);
    return NextResponse.json(
      { error: 'Failed to insert lease circuit data' },
      { status: 500 }
    );
  }
}


