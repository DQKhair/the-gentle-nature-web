import { NotifierNotConfiguredError } from "@/features/consult/api/NotifierNotConfiguredError";
import { sendConsultNotification } from "@/features/consult/api/sendConsultNotification";
import { buildConsultMessage } from "@/features/consult/buildConsultMessage";
import {
  isHoneypotFilled,
  parseConsultRequest,
} from "@/features/consult/consultRequest";
import { getProducts } from "@/features/shop/api/products";

/** POST /api/consult with { name, phone, items }. Sends the request to the shop and returns { status: "sent" }. */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { message: "Nội dung gửi lên không phải JSON hợp lệ" },
      { status: 400 },
    );
  }

  // Pretend success so bots get no signal, but send nothing.
  if (isHoneypotFilled(body)) return Response.json({ status: "sent" });

  const consultRequest = parseConsultRequest(body);
  if (!consultRequest) {
    return Response.json(
      { message: "Cần số điện thoại hợp lệ và 1 đến 10 sản phẩm" },
      { status: 400 },
    );
  }

  const products = await getProducts();
  const hasUnknownProduct = consultRequest.items.some(
    ({ slug }) => !products.some((product) => product.slug === slug),
  );
  if (hasUnknownProduct) {
    return Response.json(
      { message: "Có sản phẩm không tồn tại" },
      { status: 400 },
    );
  }

  try {
    await sendConsultNotification(buildConsultMessage(consultRequest, products));
  } catch (error) {
    if (error instanceof NotifierNotConfiguredError) {
      return Response.json(
        { message: "Chức năng gửi yêu cầu chưa được cấu hình" },
        { status: 503 },
      );
    }
    console.error("Consult request was not delivered:", error);
    return Response.json(
      { message: "Chưa gửi được yêu cầu, bạn thử lại sau nhé" },
      { status: 502 },
    );
  }
  return Response.json({ status: "sent" });
}
