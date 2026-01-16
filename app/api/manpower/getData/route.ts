import { prisma } from '@/app/src/lib/prisma';
import { NextResponse } from 'next/server';

interface ManpowerFilters {
  post?: { contains: string };
  position?: { contains: string };
  qualifications?: { contains: string };
  date?: { gte: Date; lte: Date };
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const post = searchParams.get("post");
    const position = searchParams.get("position");
    const qualifications = searchParams.get("qualifications");
    const year = searchParams.get("date");

    const where: ManpowerFilters = {};

    if (post) {
      where.post = { contains: post };
    }

    if (position) {
      where.position = { contains: position };
    }

    if (qualifications) {
      where.qualifications = { contains: qualifications };
    }

    if (year) {
      const start = new Date(`${year}-01-01`);
      const end = new Date(`${year}-12-31`);

      where.date = {
        gte: start,
        lte: end,
      };
    }

    const manpower = await prisma.manpower.findMany({
      where,
      orderBy: {
        created_at: "asc",
      },
    });

    const manpowerJSONOutput = manpower.map((m) => ({
      item_id: m.id,
      post: m.post ?? "",
      position: m.position ?? "",
      no_of_officials: m.no_of_officials ?? "",
      salary: m.salary ?? "",
      file_name:m.file_name ?? "",
      date: m.date ? m.date.toISOString().split("T")[0] : "",
      tax: m.tax ?? "",
      qualifications: m.qualifications ?? "",
    }));

    return NextResponse.json(
      { manpowerJSONOutput },
      { status: 200 }
    );
  } catch (error) {
    console.error("[GET_MANPOWER_ERROR]", error);
    return NextResponse.json(
      { error: "Failed to fetch manpower data" },
      { status: 500 }
    );
  }
}
