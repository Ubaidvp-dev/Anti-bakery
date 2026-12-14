import { ShoppingCart } from "lucide-react";

// Server component — no "use client". It only shows data.
export default function ProductCard({ name, price, image, eggless }) {
  return (
    <article className="group rounded-[18px] border border-line bg-white p-3 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-4">
      <div className="relative aspect-[1.27] overflow-hidden rounded-[14px] bg-lavender">
        <img
          src={image}
          alt={name}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {eggless && (
          <span className="absolute left-2 top-2 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-pink">
            Eggless
          </span>
        )}
      </div>

      <div className="mt-4 flex items-end justify-between gap-2 px-1 pb-1">
        <div>
          <h3 className="text-[14px] font-semibold text-ink sm:text-[16px]">{name}</h3>
          <p className="mt-1.5 text-[15px] font-bold text-ink sm:text-[17px]">${price.toFixed(2)}</p>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-white sm:size-11">
          <ShoppingCart className="size-[18px]" />
        </span>
      </div>
    </article>
  );
}