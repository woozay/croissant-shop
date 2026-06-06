import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { name, description, price, imageUrl, available } = body;

  if (!name || !description || price == null) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const [product] = await db
    .insert(products)
    .values({ name, description, price: Number(price), imageUrl: imageUrl || null, available: available ?? true })
    .returning();

  return NextResponse.json(product);
}

export async function PATCH(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { id, ...fields } = body;
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const [product] = await db
    .update(products)
    .set({ ...fields, price: fields.price != null ? Number(fields.price) : undefined })
    .where(eq(products.id, id))
    .returning();

  return NextResponse.json(product);
}

export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await req.json();
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await db.delete(products).where(eq(products.id, id));
  return NextResponse.json({ success: true });
}
