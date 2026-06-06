import { db } from "@/db";
import { orders, products } from "@/db/schema";
import { eq, count, sum } from "drizzle-orm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingBag, UtensilsCrossed, Users, TrendingUp } from "lucide-react";

export default async function AdminDashboard() {
  const [totalOrdersResult] = await db.select({ count: count() }).from(orders);
  const [paidOrdersResult] = await db
    .select({ count: count() })
    .from(orders)
    .where(eq(orders.status, "paid"));
  const [revenueResult] = await db
    .select({ total: sum(orders.total) })
    .from(orders)
    .where(eq(orders.status, "paid"));
  const [productsResult] = await db.select({ count: count() }).from(products);

  const revenue = Number(revenueResult?.total ?? 0);

  const stats = [
    {
      label: "Total Orders",
      value: totalOrdersResult.count,
      icon: ShoppingBag,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Paid Orders",
      value: paidOrdersResult.count,
      icon: TrendingUp,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Revenue",
      value: `£${revenue.toFixed(2)}`,
      icon: TrendingUp,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Products",
      value: productsResult.count,
      icon: UtensilsCrossed,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  const recentOrders = await db
    .select()
    .from(orders)
    .orderBy(orders.createdAt)
    .limit(5);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label}>
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`${bg} ${color} p-3 rounded-lg`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="text-xl font-bold">{value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          {recentOrders.length === 0 ? (
            <p className="text-muted-foreground text-sm">No orders yet.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 font-medium text-muted-foreground">ID</th>
                  <th className="text-left py-2 font-medium text-muted-foreground">Customer</th>
                  <th className="text-left py-2 font-medium text-muted-foreground">Total</th>
                  <th className="text-left py-2 font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b last:border-0">
                    <td className="py-3 text-muted-foreground">#{order.id}</td>
                    <td className="py-3">{order.customerName}</td>
                    <td className="py-3">£{order.total.toFixed(2)}</td>
                    <td className="py-3">
                      <span className={`capitalize px-2 py-0.5 rounded-full text-xs font-medium ${
                        order.status === "paid" ? "bg-green-100 text-green-700" :
                        order.status === "fulfilled" ? "bg-blue-100 text-blue-700" :
                        order.status === "cancelled" ? "bg-red-100 text-red-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
