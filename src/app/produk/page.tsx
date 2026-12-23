import type { Metadata } from "next";
import { ProductsShop } from "@/components/sections/ProductsShop";
import { productsConfig } from "@/data/products";

export const metadata: Metadata = {
  title: `${productsConfig.title} | Raymond`,
  description: productsConfig.subtitle,
  alternates: { canonical: "/produk" },
};

export default function ProdukPage() {
  return <ProductsShop />;
}
