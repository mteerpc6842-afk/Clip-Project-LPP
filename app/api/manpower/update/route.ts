import { prisma } from "../../../src/lib/prisma";
import { NextResponse } from "next/server";
import { Manpower } from "@/app/src/constants/ManpowerInterface";

type UpdateManpowerRequestBody = {
  manpowerJSONOutput: Manpower[];
};

export async function PUT(req: Request) {
  try {
    const body: UpdateManpowerRequestBody = await req.json();
    const { manpowerJSONOutput } = body;

    await prisma.$transaction(async (tx) => {
      for (const item of manpowerJSONOutput) {
        if (item.item_id) {
          // ---------- UPDATE ----------
          await tx.manpower.update({
            where: { id: Number(item.item_id) },
            data: {
              post: item.post,
              position: item.position,
              no_of_officials: item.no_of_officials,
              salary: item.salary,
              date: item.date ? new Date(item.date) : null,
              file_name:item.file_name,
              tax: item.tax,
              qualifications: item.qualifications,
            },
          });
        } else {
          // ---------- CREATE ----------
          await tx.manpower.create({
            data: {
              post: item.post,
              position: item.position,
              no_of_officials: item.no_of_officials,
              salary: item.salary,
              date: item.date ? new Date(item.date) : null,
              tax: item.tax,
              qualifications: item.qualifications,
            },
          });
        }
      }
    });

    return NextResponse.json(
      { message: "Manpower data updated successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("[UPDATE_MANPOWER_ERROR]", error);
    return NextResponse.json(
      { error: "Failed to update manpower data" },
      { status: 500 }
    );
  }
}
