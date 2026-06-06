import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";
import { ProductCard } from "@/components/product-card";

export const revalidate = 60;

export default async function MenuPage() {
  const allProducts = await db
    .select()
    .from(products)
    .orderBy(products.createdAt);

  const available = allProducts.filter((p) => p.available);
  const soldOut = allProducts.filter((p) => !p.available);
  const sorted = [...available, ...soldOut];

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold">Our Menu</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Choose your croissants and add them to your basket.
        </p>
      </div>

      {sorted.length === 0 ? (
        <div className="text-center py-24 text-muted-foreground">
          <p className="text-xl">No croissants available yet. Check back soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sorted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
