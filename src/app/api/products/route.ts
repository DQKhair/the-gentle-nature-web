import { getProducts } from "@/features/shop/api/products";

export const dynamic = "force-static";

/** GET /api/products returns the full catalog, the same shape the NestJS endpoint will return. */
export async function GET() {
  return Response.json({ products: await getProducts() });
}