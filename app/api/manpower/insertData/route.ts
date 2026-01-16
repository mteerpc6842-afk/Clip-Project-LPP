import { prisma } from '@/app/src/lib/prisma';
import { NextResponse } from 'next/server';
import { Manpower } from '@/app/src/constants/ManpowerInterface';

export type InsertManpowerRequestBody = {
  manpowerJSONOutput: Manpower[];
};

export async function POST(req: Request) {
  try {
    const body: InsertManpowerRequestBody = await req.json();
    const { manpowerJSONOutput } = body;

    await prisma.$transaction(async (tx) => {
      for (const manpower of manpowerJSONOutput) {
        await tx.manpower.create({
          data: {
            post: manpower.post,
            position: manpower.position,
            no_of_officials: manpower.no_of_officials,
            salary: manpower.salary,
            file_name:manpower.file_name,
            date: manpower.date ? new Date(manpower.date) : null,
            tax: manpower.tax,
            qualifications: manpower.qualifications,
          },
        });
      }
    });

    return NextResponse.json(
      { message: 'Manpower data inserted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('[INSERT_MANPOWER_ERROR]', error);
    return NextResponse.json(
      { error: 'Failed to insert manpower data' },
      { status: 500 }
    );
  }
}
