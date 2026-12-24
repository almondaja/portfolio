"use client";

import { useMemo, useState } from "react";
import { ExternalLink, GitBranch } from "lucide-react";
import {
  products,
  productsConfig,
  productAccents,
  buyMailto,
  type Product,
  type ProductAccentId,
} from "@/data/products";

function ProductCard({ product, accent }: { product: Product; accent: string }) {
  return (
    <article
      className="flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-violet-100 bg-white/90 transition-transform duration-200 hover:-translate-y-1"
      style={{ borderColor: `${accent}22` }}
    >
      <div
        className={`relative flex h-40 items-center justify-center overflow-hidden border-b border-violet-100 ${product.image ? "" : "p-4"}`}
        style={{ background: `linear-gradient(135deg, ${accent}18, transparent 70%)` }}
      >
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.image} alt={`${product.name} preview`} className="h-full w-full object-cover object-top" loading="lazy" />
        ) : (
          <span aria-hidden="true" className="text-4xl font-black" style={{ color: `${accent}55` }}>
            {product.name.slice(0, 2).toUpperCase()}
          </span>
        )}
        {product.badge && (
          <span
            className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-extrabold text-white"
            style={{ backgroundColor: accent }}
          >
            {product.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-extrabold leading-tight text-[#292542]">{product.name}</h3>
          <span
            className="shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px]"
            style={{ borderColor: `${accent}33`, color: accent }}
          >
            {product.category}
          </span>
        </div>
        <div className="flex-1">
          <p className="mt-3 text-sm leading-6 text-[#716C88]">{product.description}</p>
          {product.highlights && product.highlights.length > 0 && (
            <ul className="mt-3 space-y-1.5" aria-label={`${product.name} highlights`}>
              {product.highlights.map((item) => (
                <li key={item} className="flex gap-2 text-xs leading-5 text-[#716C88]">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                    style={{ backgroundColor: accent }}
                  />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
        {(product.demo || product.github) && (
          <div className="mt-4 flex flex-wrap gap-2">
            {product.demo && (
              <a
                href={product.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full border px-3 py-2 text-xs font-extrabold transition-colors hover:bg-[#F7F5FF]"
                style={{ borderColor: `${accent}33`, color: accent }}
              >
                Live demo <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}
            {product.github && (
              <a
                href={product.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${product.name} di GitHub`}
                className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full border px-3 py-2 text-xs font-extrabold transition-colors hover:bg-[#F7F5FF]"
                style={{ borderColor: `${accent}33`, color: accent }}
              >
                <GitBranch size={14} aria-hidden="true" /> GitHub
              </a>
            )}
          </div>
        )}
        {product.price && (
          <p className="mt-4 font-mono text-sm font-bold" style={{ color: accent }}>
            {product.price}
          </p>
        )}
        {product.soldOut ? (
          <button
            type="button"
            disabled
            className="mt-3 inline-flex min-h-10 items-center justify-center rounded-full px-3 py-2 text-xs font-extrabold text-white opacity-45"
            style={{ backgroundColor: accent }}
          >
            Habis
          </button>
        ) : (
          <a
            href={buyMailto(product)}
            className="mt-3 inline-flex min-h-10 items-center justify-center rounded-full px-3 py-2 text-xs font-extrabold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: accent }}
          >
            Beli via email
          </a>
        )}
      </div>
    </article>
  );
}

export function ProductsShop() {
  const [accent, setAccent] = useState<ProductAccentId>("violet");
  const current = useMemo(
    () => productAccents.find((a) => a.id === accent) ?? productAccents[0],
    [accent],
  );
  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))),
    [],
  );
  const [category, setCategory] = useState<string>("all");
  const visible = products.filter((p) => category === "all" || p.category === category);

  return (
    <main id="main-content" tabIndex={-1} className="relative outline-none pb-20 pt-28 md:pt-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-eyebrow">
              <span aria-hidden="true">◆</span> Produk
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-[-.05em] text-[#292542] md:text-3xl">
              {productsConfig.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{productsConfig.subtitle}</p>
          </div>

          <div className="flex items-center gap-2" role="group" aria-label="Pilih tema warna">
            {productAccents.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setAccent(item.id)}
                aria-label={`Tema ${item.label}`}
                aria-pressed={accent === item.id}
                className="h-7 w-7 rounded-full border-2 transition-transform hover:scale-110"
                style={{
                  backgroundColor: item.color,
                  borderColor: accent === item.id ? "#211D3B" : "transparent",
                }}
              />
            ))}
          </div>
        </div>

        {categories.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
            {["all", ...categories].map((cat) => {
              const label = cat === "all" ? "Semua" : cat;
              const isActive = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={isActive}
                  className="rounded-full border px-3 py-1.5 text-xs font-extrabold transition-colors"
                  style={{
                    borderColor: isActive ? current.color : "#E6E0F7",
                    color: isActive ? "#fff" : "#66539D",
                    backgroundColor: isActive ? current.color : "transparent",
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        {visible.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-dashed border-violet-200 p-10 text-center text-sm text-muted">
            {productsConfig.note}
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} accent={current.color} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
