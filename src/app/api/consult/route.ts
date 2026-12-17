import { after } from "next/server";
import { NotifierNotConfiguredError } from "@/features/consult/api/NotifierNotConfiguredError";
import {
  buildStoredConsultItems,
  checkConsultRateLimit,
  isConsultStoreConfigured,
  markConsultNotificationFailed,
  markConsultNotificationSent,
  saveConsultRequest,
} from "@/features/consult/api/consultStore";
import {
  getConsultChannel,
  sendConsultNotification,
} from "@/features/consult/api/sendConsultNotification";
import { buildConsultMessage } from "@/features/consult/buildConsultMessage";
import { getClientIpHash } from "@/features/consult/clientIp";
import {
  isHoneypotFilled,
  parseConsultRequest,
} from "@/features/consult/consultRequest";
import { getProducts } from "@/features/shop/api/products";

const formatErrorMessage = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

/** Sends the shop notification after the response is returned so slow or failed Zalo calls never delay the visitor. */
async function deliverSavedConsultNotification(
  recordId: number,
  message: string,
): Promise<void> {
  try {
    await sendConsultNotification(message);
    await markConsultNotificationSent(recordId).catch((error) => {
      console.error("Failed to mark consult request as sent:", error);
    });
  } catch (error) {
    console.error(
      "Consult request was saved in database but notification failed:",
      error,
    );
    await markConsultNotificationFailed(
      recordId,
      formatErrorMessage(error),
    ).catch((updateError) => {
      console.error(
        "Failed to record consult notification error:",
        updateError,
      );
    });
  }
}

/** POST /api/consult with { name, phone, items }. Saves to Neon Postgres, enforces anti-spam limits and notifies the shop in the background. */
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

  const notificationMessage = buildConsultMessage(consultRequest, products);

  if (isConsultStoreConfigured()) {
    const clientIpHash = getClientIpHash(request.headers);
    try {
      const rateLimit = await checkConsultRateLimit(
        consultRequest.phone,
        clientIpHash,
      );
      if (!rateLimit.allowed) {
        return Response.json(
          { message: rateLimit.message },
          { status: 429 },
        );
      }

      const savedRecordId = await saveConsultRequest({
        name: consultRequest.name,
        phone: consultRequest.phone,
        items: buildStoredConsultItems(consultRequest, products),
        clientIpHash,
        notificationChannel: getConsultChannel(),
      });

      after(() =>
        deliverSavedConsultNotification(savedRecordId, notificationMessage),
      );

      return Response.json({ status: "saved" });
    } catch (error) {
      // If Postgres is temporarily unreachable, fall back to direct notification so the lead is not lost.
      console.error(
        "Consult database error, falling back to direct notification:",
        error,
      );
    }
  }

  try {
    await sendConsultNotification(notificationMessage);
    return Response.json({ status: "sent" });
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
}
