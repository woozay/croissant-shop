import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Croissant, Star, Clock, Leaf } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative bg-amber-50 py-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="flex justify-center mb-6">
            <Croissant className="h-16 w-16 text-amber-600" />
          </div>
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Artisan Croissants,{" "}
            <span className="text-amber-600">Baked Fresh Daily</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Hand-crafted using traditional French techniques and the finest
            ingredients. Each croissant is a labour of love.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/menu"
              className={cn(buttonVariants({ size: "lg" }), "bg-amber-600 hover:bg-amber-700 text-white")}
            >
              Order Now
            </Link>
            <Link
              href="/menu"
              className={buttonVariants({ size: "lg", variant: "outline" })}
            >
              View Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why La Boulangerie?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Star className="h-8 w-8 text-amber-600" />,
                title: "Premium Ingredients",
                description:
                  "We use only the finest French butter and unbleached flour for an unmatched flavour.",
              },
              {
                icon: <Clock className="h-8 w-8 text-amber-600" />,
                title: "Baked Fresh Daily",
                description:
                  "Every croissant is baked fresh each morning. Order by 9am for same-day collection.",
              },
              {
                icon: <Leaf className="h-8 w-8 text-amber-600" />,
                title: "No Additives",
                description:
                  "Our recipes contain no preservatives, artificial flavours, or colourings. Just honest baking.",
              },
            ].map(({ icon, title, description }) => (
              <div key={title} className="text-center p-6 rounded-xl bg-amber-50">
                <div className="flex justify-center mb-4">{icon}</div>
                <h3 className="text-xl font-semibold mb-2">{title}</h3>
                <p className="text-gray-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-amber-600 text-white text-center">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Ready to order?</h2>
          <p className="text-amber-100 mb-8 text-lg">
            Browse our full menu and build your perfect box of croissants.
          </p>
          <Link
            href="/menu"
            className={buttonVariants({ size: "lg", variant: "secondary" })}
          >
            Browse the Menu
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t text-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} La Boulangerie. All rights reserved.</p>
      </footer>
    </div>
  );
}
