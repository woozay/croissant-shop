"use client";

import { useAtom, useAtomValue } from "jotai";
import { cartAtom, cartTotalAtom } from "@/store/cart";
import Link from "next/link";
import Image from "next/image";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus, Trash2, ShoppingBasket } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BasketPage() {
  const [cart, setCart] = useAtom(cartAtom);
  const total = useAtomValue(cartTotalAtom);

  function increment(id: number) {
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i))
    );
  }

  function decrement(id: number) {
    setCart((prev) => {
      const item = prev.find((i) => i.id === id);
      if (!item) return prev;
      if (item.quantity === 1) return prev.filter((i) => i.id !== id);
      return prev.map((i) =>
        i.id === id ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  }

  function remove(id: number) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  if (cart.length === 0) {
    return (
      <div className="container mx-auto max-w-2xl px-4 py-24 text-center">
        <ShoppingBasket className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
        <h1 className="text-2xl font-bold mb-2">Your basket is empty</h1>
        <p className="text-muted-foreground mb-8">
          Add some croissants to get started.
        </p>
        <Link
          href="/menu"
          className={cn(buttonVariants(), "bg-amber-600 hover:bg-amber-700 text-white")}
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Your Basket</h1>

      <div className="space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center gap-4 py-4">
            <div className="relative h-16 w-16 rounded-lg overflow-hidden bg-amber-50 shrink-0">
              {item.imageUrl ? (
                <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
              ) : (
                <div className="flex items-center justify-center h-full text-2xl">🥐</div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate">{item.name}</p>
              <p className="text-sm text-muted-foreground">
                £{item.price.toFixed(2)} each
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => decrement(item.id)}>
                <Minus className="h-3 w-3" />
              </Button>
              <span className="w-6 text-center font-medium">{item.quantity}</span>
              <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => increment(item.id)}>
                <Plus className="h-3 w-3" />
              </Button>
            </div>

            <p className="w-16 text-right font-semibold">
              £{(item.price * item.quantity).toFixed(2)}
            </p>

            <Button
              size="icon"
              variant="ghost"
              className="text-destructive hover:text-destructive"
              onClick={() => remove(item.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>

      <Separator className="my-6" />

      <div className="flex items-center justify-between text-lg font-semibold mb-8">
        <span>Total</span>
        <span>£{total.toFixed(2)}</span>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/menu" className={cn(buttonVariants({ variant: "outline" }), "flex-1 justify-center")}>
          Continue Shopping
        </Link>
        <Link
          href="/checkout"
          className={cn(buttonVariants(), "flex-1 justify-center bg-amber-600 hover:bg-amber-700 text-white")}
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
