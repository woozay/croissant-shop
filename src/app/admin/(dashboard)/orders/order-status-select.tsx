"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const STATUSES = ["pending", "paid", "fulfilled", "cancelled"] as const;

export function OrderStatusSelect({
  id,
  current,
}: {
  id: number;
  current: string;
}) {
  const [status, setStatus] = useState(current);

  async function onChange(value: string | null) {
    if (!value) return;
    const previous = status;
    setStatus(value);

    const res = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: value }),
    });

    if (!res.ok) {
      setStatus(previous);
      toast.error("Failed to update status");
    } else {
      toast.success("Order status updated");
    }
  }

  return (
    <Select value={status} onValueChange={onChange}>
      <SelectTrigger className="w-32 h-8 text-xs">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {STATUSES.map((s) => (
          <SelectItem key={s} value={s} className="text-xs capitalize">
            {s}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
