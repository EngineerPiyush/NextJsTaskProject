"use client";
import { Bookmark} from "lucide-react";
import Image from "next/image";

export default function ProductCard({ product }) {
  return (
    <div className="group relative rounded-xl overflow-hidden border border-[#E5E7EB] hover:border-[#D1D5DB] bg-white transition-colors flex flex-col">
      <button aria-label="Save" className="absolute right-3 top-3 text-black/60 hover:text-black">
        <Bookmark size={30} />
      </button>

      <div className="w-full overflow-hidden bg-white">
        <div className="aspect-[3/4] w-full">
          <img
            src={product?.image || "/placeholder.svg"}
            alt={product?.name || "product"}
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-sm text-black leading-snug line-clamp-2 h-10">{product?.name}</h3>
        <div className="mt-auto flex items-baseline gap-2">
          <span className="text-black font-semibold">₹ {(product?.price ?? 0).toLocaleString("en-IN")}</span>
          {product?.mrp ? (
            <span className="text-black/50 line-through">{product.mrp.toLocaleString("en-IN")}</span>
          ) : null}
          <span className="text-emerald-600 text-xs font-medium">(50% Off)</span>
        </div>
      </div>

      <button
        aria-label="Add to cart"
        className="absolute bottom-3 right-3 h-9 w-9 rounded-md bg-transparent text-white grid place-items-center"
      >
        <Image src="/icons/addtocart.svg" alt="Bag" width={40} height={40} className="bg-transparent" />
      </button>
    </div>
  );
}
