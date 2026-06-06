import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { db } from "@/db";
import { orders, orderItems, products } from "@/db/schema";
import { inArray } from "drizzle-orm";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  const { cart, name, email } = await req.json();

  if (!cart?.length || !name || !email) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const productIds: number[] = cart.map((i: { id: number }) => i.id);
  const dbProducts = await db
    .select()
    .from(products)
    .where(inArray(products.id, productIds));

  const productMap = new Map(dbProducts.map((p) => [p.id, p]));

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  let total = 0;

  for (const item of cart) {
    const product = productMap.get(item.id);
    if (!product || !product.available) {
      return NextResponse.json(
        { error: `${item.name} is no longer available` },
        { status: 400 }
      );
    }
    lineItems.push({
      quantity: item.quantity,
      price_data: {
        currency: "gbp",
        unit_amount: Math.round(product.price * 100),
        product_data: {
          name: product.name,
          description: product.description,
          ...(product.imageUrl ? { images: [product.imageUrl] } : {}),
        },
      },
    });
    total += product.price * item.quantity;
  }

  // Create a pending order first so we have an ID to attach to the Stripe session
  const [order] = await db
    .insert(orders)
    .values({
      customerEmail: email,
      customerName: name,
      total,
      status: "pending",
    })
    .returning();

  await db.insert(orderItems).values(
    cart.map((item: { id: number; quantity: number; price: number }) => ({
      orderId: order.id,
      productId: item.id,
      quantity: item.quantity,
      priceAtTime: productMap.get(item.id)!.price,
    }))
  );

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lineItems,
    customer_email: email,
    metadata: { orderId: String(order.id) },
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/order-confirmation?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/basket`,
  });

  // Store session ID on the order
  await db
    .update(orders)
    .set({ stripeSessionId: session.id })
    .where(inArray(orders.id, [order.id]));

  return NextResponse.json({ url: session.url });
}
