import { formatPrice, getCategory, type Product } from "../products";
import { tint } from "../theme";
import { Bottle } from "./Bottle";
import { buttonClass } from "./Button";

type Props = {
  product: Product;
  index: number;
  onAdd: (name: string) => void;
};

export function ProductCard({ product, index, onAdd }: Props) {
  const category = getCategory(product.category);

  return (
    <article
      style={{ animationDelay: `${index * 60}ms` }}
      className="card-in group relative overflow-hidden rounded-3xl bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
    >
      {product.badge && (
        <span className="absolute top-4 left-4 z-10 rounded-full bg-sun px-3 py-1 text-[11px] font-bold text-ink">
          {product.badge}
        </span>
      )}
      <div
        className="flex h-48 items-center justify-center rounded-2xl"
        style={{ background: tint(category.color) }}
      >
        <Bottle
          shape={category.shape}
          color={category.color}
          className="h-40 transition duration-500 group-hover:-translate-y-2 group-hover:scale-110 group-hover:rotate-3"
        />
      </div>
      <div className="mt-4 text-xs text-muted">
        {category.name} · {product.note}
      </div>
      <h3 className="mt-1 min-h-10 text-sm leading-snug font-semibold text-ink">{product.name}</h3>
      <div className="mt-1 text-xs text-gold">
        ★ {product.rating} <span className="text-muted">({product.reviews})</span>
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="font-bold text-ink">{formatPrice(product.price)}</span>
        {product.oldPrice && (
          <s className="text-xs text-muted">{formatPrice(product.oldPrice)}</s>
        )}
      </div>
      <button
        onClick={() => onAdd(product.name)}
        className={buttonClass("dark", "mt-4 w-full py-2.5")}
      >
        Thêm vào giỏ
      </button>
    </article>
  );
}

