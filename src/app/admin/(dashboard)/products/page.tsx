import { db } from "@/db";
import { products } from "@/db/schema";
import { ProductsTable } from "./products-table";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const allProducts = await db.select().from(products).orderBy(products.createdAt);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Products</h1>
      <ProductsTable initialProducts={allProducts} />
    </div>
  );
}
