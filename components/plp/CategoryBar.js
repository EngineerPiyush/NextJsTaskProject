"use client";
import Image from "next/image";

const items = [
  { label: "All Bags", img: "/icons/shopping-bag.svg" },
  { label: "Vanity Pouch", img: "/icons/vanity-pouch.svg" },
  { label: "Tote Bag", img: "/icons/tote-bag.svg" },
  { label: "Duffle Bag", img: "/icons/duffle-bag.svg" },
  { label: "Laptop Sleeve", img: "/icons/laptop-sleeve.svg" },
  { label: "Messenger Bags", img: "/icons/messenger-bag.svg" },
  { label: "Slings Bags", img: "/icons/slings-bag.svg" },
  { label: "Handbags", img: "/icons/handbag.svg" },
  { label: "Backpacks", img: "/icons/backpack.svg" },
];

export default function CategoryBar() {
  return (
    <div className="w-full overflow-x-auto category-scroll">
      <div className="min-w-max grid grid-flow-col auto-cols-max gap-12 py-6">
        {items.map(({ label, img }) => (
          <div key={label} className="flex flex-col items-center gap-2 min-w-[84px]">
            <Image
              src={img}
              alt={label}
              width={50}
              height={50}
              className="object-contain w-[50px] h-[50px]"
            />
            <span className="text-xs text-white/80">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

