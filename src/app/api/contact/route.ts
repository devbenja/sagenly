import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, company, projectType, budget, message } = body ?? {};

    if (
      typeof name !== "string" ||
      name.trim().length < 2 ||
      typeof email !== "string" ||
      !/^\S+@\S+\.\S+$/.test(email) ||
      typeof projectType !== "string" ||
      !projectType ||
      typeof budget !== "string" ||
      !budget ||
      typeof message !== "string" ||
      message.trim().length < 20
    ) {
      return NextResponse.json(
        { ok: false, error: "Invalid input" },
        { status: 400 }
      );
    }

    const record = await db.contactSubmission.create({
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        company: typeof company === "string" ? company.trim() || null : null,
        projectType,
        budget,
        message: message.trim(),
      },
    });

    return NextResponse.json({ ok: true, id: record.id });
  } catch (err) {
    console.error("[contact] submission failed", err);
    return NextResponse.json(
      { ok: false, error: "Server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const recent = await db.contactSubmission.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
      select: {
        id: true,
        name: true,
        projectType: true,
        budget: true,
        createdAt: true,
        status: true,
      },
    });
    return NextResponse.json({ ok: true, recent });
  } catch (err) {
    console.error("[contact] list failed", err);
    return NextResponse.json(
      { ok: false, error: "Server error" },
      { status: 500 }
    );
  }
}
