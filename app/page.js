"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import CategoryBar from "../components/plp/CategoryBar";
import ProductCard from "../components/plp/ProductCard";
import Image from "next/image";

export default function Page() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    axios.get("https://fakestoreapi.com/products")
      .then((res) => {
        if (!mounted) return;
        const normalized = res.data.map((p) => ({
          id: String(p.id),
          name: p.title,
          price: Math.round(Number(p.price) * 83),
          mrp: Math.round(Number(p.price) * 120),
          discountLabel: "",
          image: p.image,
        }));
        setProducts(normalized);
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
    return () => { mounted = false; };
  }, []);

  return (
    <section className="py-8">
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="text-lg text-white/80">Bags · Backpacks</h1>
        <div className="text-sm text-white/60 flex items-center gap-2">
          <span>{loading ? "…" : `${products.length} products`}</span>
          <button aria-label="Sort/Filter" className="text-white/60 hover:text-white"><Image src="/icons/products.svg" alt="Wishlist" width={20} height={20}
          className="w-5 h-5 opacity-70 group-hover:opacity-100 transition" /></button>
        </div>
      </div>
      <div className="mt-6"><CategoryBar /></div>
      <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {(loading ? Array.from({ length: 12 }).map((_, i) => ({ id: i })) : products).map((p) => (
          <div key={p.id} className={loading ? "animate-pulse bg-white/5 rounded-xl h-[380px]" : undefined}>
            {!loading && <ProductCard product={p} />}
          </div>
        ))}
      </div>
    </section>
  );
}
