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
  ItemsJSONOutput: LeaseCircuitItemsJSON;
  leaseCircuitSpecificationsJSONOutput: LeaseCircuitSpecificationsJSON;
};

/* ============================
   POST : INSERT DATA
============================ */
export async function POST(req: Request) {
  try {
    const body: InsertLeaseCircuitRequestBody = await req.json();
    const {
      ItemsJSONOutput,
      leaseCircuitSpecificationsJSONOutput,
    } = body;

    console.log(ItemsJSONOutput, leaseCircuitSpecificationsJSONOutput); 
    /** Map specifications by to_location */
    const specMap: Record<string, string[]> = {};

    for (const spec of leaseCircuitSpecificationsJSONOutput) {
      const key = spec.to_location ?? '';
      if (!key) continue;

      if (!specMap[key]) specMap[key] = [];
      specMap[key].push(spec.specification);
    }

    await prisma.$transaction(async (tx) => {
      for (const item of ItemsJSONOutput) {
        const specsForLocation = specMap[item.to_location ?? ''] ?? [];

        await tx.leaseCircuit.create({
          data: {
            currency: item.currency ?? null,
            project_name: item.project_name,
            date: new Date(item.date),

            vendor_name: item.vendor_name ?? null,
            from_location: item.from_location ?? null,
            to_location: item.to_location,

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

/* ============================
   GET : FETCH DATA
============================ */
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const project_name = searchParams.get('project_name');
    const vendor_name = searchParams.get('vendor_name');
    const from_location = searchParams.get('from_location');
    const to_location = searchParams.get('to_location');
    const year = searchParams.get('year');

    const where: LeaseCircuitFilters = {};

    if (project_name) {
      where.project_name = { contains: project_name };
    }

    if (vendor_name) {
      where.vendor_name = { contains: vendor_name };
    }

    if (from_location) {
      where.from_location = { contains: from_location };
    }

    if (to_location) {
      where.to_location = { contains: to_location };
    }

    if (year) {
      where.date = {
        gte: new Date(`${year}-01-01`),
        lte: new Date(`${year}-12-31`),
      };
    }

    const leaseCircuits = await prisma.leaseCircuit.findMany({
      where,
      include: {
        specifications: true,
      },
      orderBy: {
        created_at: 'asc',
      },
    });

    const ItemsJSONOutput: LeaseCircuitItemsJSON =
      leaseCircuits.map((lc) => ({
        lease_circuit_id: lc.id,
        project_name: lc.project_name,
        date: lc.date.toISOString().split('T')[0],

        vendor_name: lc.vendor_name ?? '',
        from_location: lc.from_location ?? '',
        to_location: lc.to_location,

        bandwidth: lc.bandwidth ?? '',
        no_of_circuits: lc.no_of_circuits ?? '',

        one_time_charges: lc.one_time_charges ?? '0',
        annual_recurring_charges: lc.annual_recurring_charges ?? '0',
        gst: lc.gst ?? '0',
        mode_of_tender: lc.mode_of_tender ?? '',
      }));

    const leaseCircuitSpecificationsJSONOutput: LeaseCircuitSpecificationsJSON =
      leaseCircuits.flatMap((lc) =>
        lc.specifications.map((spec) => ({
          spec_id: spec.id,
          lease_circuit_id: lc.id,
          to_location: lc.to_location,
          specification: spec.specification,
        }))
      );

    return NextResponse.json(
      {
        ItemsJSONOutput,
        leaseCircuitSpecificationsJSONOutput,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[LEASE_CIRCUIT_GET_ERROR]', error);
    return NextResponse.json(
      { error: 'Failed to fetch lease circuit data' },
      { status: 500 }
    );
  }
}
