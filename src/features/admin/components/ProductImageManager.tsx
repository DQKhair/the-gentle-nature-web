import Image from "next/image";
import { deleteProductImage, reorderProductImages } from "../actions/productActions";
import { moveImageId } from "../moveImageId";
import type { AdminProductImage } from "../types";
import { ActionButton } from "./ActionButton";
import { cardClass, dangerButtonClass, secondaryButtonClass } from "./adminStyles";
import { ProductImageAltForm } from "./ProductImageAltForm";
import { ProductImageUploadForm } from "./ProductImageUploadForm";

const THUMBNAIL_SIZES = "96px";


/** Photos of a product: the first one is the main photo shown in lists and shared links. */
export function ProductImageManager({
  productId,
  images,
}: {
  productId: string;
  images: AdminProductImage[];
}) {
  const imageIds = images.map(({ id }) => id);
  return (
    <section aria-labelledby="product-images-title" className={`${cardClass} space-y-5`}>
      <h2 id="product-images-title" className="font-heading text-xl font-bold text-ink">
        Ảnh sản phẩm
      </h2>
      {images.length === 0 ? (
        <p className="text-sm text-muted">
          Chưa có ảnh. Website sẽ hiện hình minh họa cho tới khi bạn thêm ảnh.
        </p>
      ) : (
        <ol className="space-y-4">
          {images.map((image, index) => (
            <li
              key={image.id}
              className="flex flex-col gap-3 rounded-xl p-3 ring-1 ring-black/5 sm:flex-row sm:items-start"
            >
              <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-lg bg-cream">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={THUMBNAIL_SIZES}
                  className="object-cover"
                />
                {index === 0 && (
                  <span className="absolute inset-x-0 bottom-0 bg-brand/90 py-0.5 text-center text-[11px] font-semibold text-white">
                    Ảnh chính
                  </span>
                )}
              </div>
              <ProductImageAltForm productId={productId} image={image} />
              <div className="flex flex-wrap gap-2 sm:flex-col">
                {index > 0 && (
                  <ActionButton
                    action={reorderProductImages}
                    fields={{ id: productId, imageIds: moveImageId(imageIds, index, -1) }}
                    className={secondaryButtonClass}
                    label={`Đưa ảnh ${index + 1} lên trước`}
                  >
                    Lên
                  </ActionButton>
                )}
                {index < images.length - 1 && (
                  <ActionButton
                    action={reorderProductImages}
                    fields={{ id: productId, imageIds: moveImageId(imageIds, index, 1) }}
                    className={secondaryButtonClass}
                    label={`Đưa ảnh ${index + 1} xuống sau`}
                  >
                    Xuống
                  </ActionButton>
                )}
                <ActionButton
                  action={deleteProductImage}
                  fields={{ id: productId, imageId: image.id }}
                  className={dangerButtonClass}
                  confirmMessage="Xóa ảnh này? Không thể hoàn tác."
                  label={`Xóa ảnh ${index + 1}`}
                >
                  Xóa
                </ActionButton>
              </div>
            </li>
          ))}
        </ol>
      )}
      <ProductImageUploadForm productId={productId} />
    </section>
  );
}
