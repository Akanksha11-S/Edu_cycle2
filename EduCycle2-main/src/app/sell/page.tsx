"use client";

import { SellForm } from "@/components/products/sell-form";
import { getCategories } from "@/lib/data";
import { useState, useEffect } from "react";
import type { Category } from "@/lib/types";

export default function SellPage() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  return (
    <div>
      <SellForm categories={categories} />
    </div>
  );
}
