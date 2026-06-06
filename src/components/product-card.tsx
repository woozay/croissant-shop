"use client";

import Image from "next/image";
import { useAtom } from "jotai";
import { cartAtom, CartItem } from "@/store/cart";
import { type Product } from "@/db/schema";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Minus } from "lucide-react";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const [cart, setCart] = useAtom(cartAtom);

  const item = cart.find((i) => i.id === product.id);
  const quantity = item?.quantity ?? 0;

  function addToCart() {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      const newItem: CartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        imageUrl: product.imageUrl,
      };
      toast.success(`${product.name} added to basket`);
      return [...prev, newItem];
    });
  }

  function removeFromCart() {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (!existing) return prev;
      if (existing.quantity === 1) return prev.filter((i) => i.id !== product.id);
      return prev.map((i) =>
        i.id === product.id ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  }

  return (
    <Card className="overflow-hidden flex flex-col">
      <div className="relative aspect-[4/3] bg-amber-50">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-6xl">
            🥐
          </div>
        )}
        {!product.available && (
          <Badge
            variant="destructive"
            className="absolute top-2 right-2"
          >
            Sold Out
          </Badge>
        )}
      </div>
      <CardContent className="flex-1 p-4">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
          {product.description}
        </p>
        <p className="mt-3 font-bold text-amber-700 text-lg">
          £{product.price.toFixed(2)}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        {quantity === 0 ? (
          <Button
            className="w-full bg-amber-600 hover:bg-amber-700 text-white"
            onClick={addToCart}
            disabled={!product.available}
          >
            Add to Basket
          </Button>
        ) : (
          <div className="flex items-center gap-3 w-full justify-between">
            <Button size="icon" variant="outline" onClick={removeFromCart}>
              <Minus className="h-4 w-4" />
            </Button>
            <span className="font-semibold text-lg">{quantity}</span>
            <Button
              size="icon"
              variant="outline"
              onClick={addToCart}
              disabled={!product.available}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
