import { getProductBySlug, getProducts } from "@/features/shop/api/products";

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map(({ slug }) => ({ slug }));
}

/** GET /api/products/:slug returns one product, or 404 when the slug is unknown. */
export async function GET(_request: Request, { params }: RouteContext<"/api/products/[slug]">) {  
  const product = await getProductBySlug((await params).slug);
  if (!product) return Response.json({ message: "Không tìm thấy sản phẩm" }, { status: 404 });
  return Response.json({ product });
}