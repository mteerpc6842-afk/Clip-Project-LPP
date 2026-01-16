import { prisma } from "../../../src/lib/prisma";
import { NextResponse } from "next/server";
import {
  LeaseCircuitItemsJSON,
  LeaseCircuitSpecificationsJSON,
} from "@/app/src/constants/LeaseCircuitInterface";

type UpdateLeaseCircuitRequestBody = {
  itemsJSONOutput: LeaseCircuitItemsJSON;
  LeaseCircuitSpecificationsJSONOutput: LeaseCircuitSpecificationsJSON;
};

export async function PUT(req: Request) {
  try {
    const body: UpdateLeaseCircuitRequestBody = await req.json();
    const { itemsJSONOutput, LeaseCircuitSpecificationsJSONOutput } = body;

    await prisma.$transaction(async (tx) => {
      for (const item of itemsJSONOutput) {
        let leaseCircuitId: number;

        // ---------- LEASE CIRCUIT ----------
        if (item.item_id) {
          const updated = await tx.leaseCircuit.update({
            where: { id: Number(item.item_id) },
            data: {
              currency: item.currency,
              project_name: item.project_name,
              date: new Date(item.date),
              vendor_name: item.vendor_name,
              user_center:item.user_center,
              from_location: item.from_location,
              to_location: item.to_location,
              file_name:item.file_name,
              bandwidth: item.bandwidth,
              no_of_circuits: item.no_of_circuits,
              one_time_charges: item.one_time_charges,
              annual_recurring_charges: item.annual_recurring_charges,
              gst: item.gst,
              mode_of_tender: item.mode_of_tender,
            },
          });
          leaseCircuitId = updated.id;
        } else {
          const created = await tx.leaseCircuit.create({
            data: {
              currency: item.currency,
              project_name: item.project_name,
              date: new Date(item.date),
              vendor_name: item.vendor_name,
              from_location: item.from_location,
              to_location: item.to_location,
              user_center:item.user_center,
              bandwidth: item.bandwidth,
              no_of_circuits: item.no_of_circuits,
              one_time_charges: item.one_time_charges,
              annual_recurring_charges: item.annual_recurring_charges,
              gst: item.gst,
              mode_of_tender: item.mode_of_tender,
            },
          });
          leaseCircuitId = created.id;
        }

        // ---------- SPECIFICATIONS ----------
        const itemSpecs = LeaseCircuitSpecificationsJSONOutput.filter(
          (s) => s.item_id === item.item_id || s.to_location===item.to_location
        );

        for (const spec of itemSpecs) {
          if (spec.spec_id) {
            await tx.leaseCircuitSpecification.update({
              where: { id: Number(spec.spec_id) },
              data: {
                specification: spec.specification,
              },
            });
          } else {
            await tx.leaseCircuitSpecification.create({
              data: {
                specification: spec.specification,
                lease_circuit_id: leaseCircuitId,
              },
            });
          }
        }
      }
    });

    return NextResponse.json(
      { message: "Lease circuit data updated successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("[LEASE_CIRCUIT_UPDATE_ERROR]", error);
    return NextResponse.json(
      { error: "Failed to update lease circuit data" },
      { status: 500 }
    );
  }
}
