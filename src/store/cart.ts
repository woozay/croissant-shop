"use client";

import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

export type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string | null;
};

export const cartAtom = atomWithStorage<CartItem[]>("cart", []);

export const cartCountAtom = atom((get) =>
  get(cartAtom).reduce((sum, item) => sum + item.quantity, 0)
);

export const cartTotalAtom = atom((get) =>
  get(cartAtom).reduce((sum, item) => sum + item.price * item.quantity, 0)
);
