"use client";

import Link from "next/link";
import { useAtomValue } from "jotai";
import { cartCountAtom } from "@/store/cart";
import { ShoppingBasket, Croissant } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Navbar() {
  const count = useAtomValue(cartCountAtom);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <Croissant className="h-6 w-6 text-amber-600" />
          <span>La Boulangerie</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-amber-600 transition-colors">
            Home
          </Link>
          <Link href="/menu" className="hover:text-amber-600 transition-colors">
            Menu
          </Link>
        </nav>

        <Link href="/basket">
          <Button variant="outline" size="sm" className="relative gap-2">
            <ShoppingBasket className="h-4 w-4" />
            <span className="hidden sm:inline">Basket</span>
            {count > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-amber-600 text-white text-xs">
                {count}
              </Badge>
            )}
          </Button>
        </Link>
      </div>
    </header>
  );
}
