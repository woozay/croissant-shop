"use client";

import { useEffect } from "react";
import { useSetAtom } from "jotai";
import { cartAtom } from "@/store/cart";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function OrderConfirmationPage() {
  const setCart = useSetAtom(cartAtom);

  useEffect(() => {
    setCart([]);
  }, [setCart]);

  return (
    <div className="container mx-auto max-w-lg px-4 py-24 text-center">
      <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-6" />
      <h1 className="text-3xl font-bold mb-3">Order Confirmed!</h1>
      <p className="text-muted-foreground text-lg mb-2">
        Thank you for your order. We&apos;ve sent a confirmation email to your inbox.
      </p>
      <p className="text-muted-foreground mb-8">
        Your freshly baked croissants will be ready shortly.
      </p>
      <Link
        href="/menu"
        className={cn(buttonVariants(), "bg-amber-600 hover:bg-amber-700 text-white")}
      >
        Order Again
      </Link>
    </div>
  );
}
