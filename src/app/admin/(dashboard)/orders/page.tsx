import { db } from "@/db";
import { orders, orderItems, products } from "@/db/schema";
import { eq } from "drizzle-orm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OrderStatusSelect } from "./order-status-select";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const allOrders = await db.select().from(orders).orderBy(orders.createdAt);

  const ordersWithItems = await Promise.all(
    allOrders.map(async (order) => {
      const items = await db
        .select({
          name: products.name,
          quantity: orderItems.quantity,
          price: orderItems.priceAtTime,
        })
        .from(orderItems)
        .innerJoin(products, eq(orderItems.productId, products.id))
        .where(eq(orderItems.orderId, order.id));
      return { ...order, items };
    })
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Orders</h1>
      <div className="space-y-4">
        {ordersWithItems.length === 0 && (
          <p className="text-muted-foreground">No orders yet.</p>
        )}
        {ordersWithItems.map((order) => (
          <Card key={order.id}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base">
                    Order #{order.id} — {order.customerName}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{order.customerEmail}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {new Date(order.createdAt).toLocaleString("en-GB")}
                  </p>
                </div>
                <div className="text-right flex flex-col items-end gap-2">
                  <p className="font-semibold">£{order.total.toFixed(2)}</p>
                  <OrderStatusSelect id={order.id} current={order.status} />
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <ul className="text-sm space-y-1 border-t pt-3">
                {order.items.map((item, i) => (
                  <li key={i} className="flex justify-between text-muted-foreground">
                    <span>{item.name} ×{item.quantity}</span>
                    <span>£{(item.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
