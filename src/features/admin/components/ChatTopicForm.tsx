"use client";

import { createChatTopic, updateChatTopic } from "../actions/chatTopicActions";
import type { ChatTopicFormValues } from "../chatTopicForm";
import { useKeptFormAction } from "../hooks/useKeptFormAction";
import { ActionMessage } from "./ActionMessage";
import { AdminField } from "./AdminField";
import { cardClass, hintClass, inputClass, labelClass, primaryButtonClass } from "./adminStyles";

type ChatTopicFormProps = {
  values: ChatTopicFormValues;
  /** Products the answer may recommend. */
  products: { slug: string; name: string }[];
  isEditing: boolean;
};

/** Create or edit a prepared question of the chat assistant. */
export function ChatTopicForm({ values, products, isEditing }: ChatTopicFormProps) {
  const { state, isPending, handleSubmit } = useKeptFormAction(
    isEditing ? updateChatTopic : createChatTopic,
  );
  return (
    <form onSubmit={handleSubmit} className={`${cardClass} space-y-5`}>
      {isEditing ? (
        <input type="hidden" name="id" value={values.id} />
      ) : (
        <AdminField
          label="Mã câu hỏi"
          htmlFor="topic-id"
          hint="Chữ thường không dấu và dấu gạch, ví dụ phi-van-chuyen. Không đổi được sau khi tạo. Để trống để tạo từ câu hỏi."
        >
          <input id="topic-id" name="id" defaultValue={values.id} className={inputClass} />
        </AdminField>
      )}
      <AdminField label="Câu hỏi" htmlFor="topic-question">
        <input
          id="topic-question"
          name="question"
          defaultValue={values.question}
          required
          className={inputClass}
        />
      </AdminField>
      <AdminField
        label="Từ khóa"
        htmlFor="topic-keywords"
        hint='Mỗi dòng một từ hoặc cụm từ khách hay gõ. Không phân biệt dấu, nên tránh cặp dễ trùng như "da dầu" và "da đầu" (dùng "da nhờn").'
      >
        <textarea
          id="topic-keywords"
          name="keywords"
          defaultValue={values.keywords}
          rows={5}
          className={inputClass}
        />
      </AdminField>
      <AdminField
        label="Câu trả lời"
        htmlFor="topic-answer"
        hint="Chỉ ghi thông tin tiệm đã xác nhận. Viết {{freeShippingThreshold}} để chèn mức miễn phí vận chuyển."
      >
        <textarea
          id="topic-answer"
          name="answer"
          defaultValue={values.answer}
          rows={5}
          required
          className={inputClass}
        />
      </AdminField>
      <fieldset>
        <legend className={labelClass}>Sản phẩm gợi ý</legend>
        <p className={hintClass}>Hiện dưới câu trả lời, tối đa 4 sản phẩm theo thứ tự danh sách.</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {products.map((product) => (
            <label key={product.slug} className="flex min-h-11 items-center gap-3 text-sm text-ink">
              <input
                type="checkbox"
                name="productSlugs"
                value={product.slug}
                defaultChecked={values.productSlugs.includes(product.slug)}
                className="h-5 w-5 shrink-0 accent-brand"
              />
              {product.name}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <AdminField label="Nút liên hệ" htmlFor="topic-cta">
          <select id="topic-cta" name="cta" defaultValue={values.cta} className={inputClass}>
            <option value="">Không có</option>
            <option value="zalo">Nhắn Zalo</option>
            <option value="fanpage">Mở Fanpage</option>
          </select>
        </AdminField>
        <AdminField label="Thứ tự" htmlFor="topic-sort-order" hint="Số nhỏ được kiểm tra và gợi ý trước.">
          <input
            id="topic-sort-order"
            name="sortOrder"
            defaultValue={values.sortOrder}
            inputMode="numeric"
            className={inputClass}
          />
        </AdminField>
      </div>
      <label className="flex min-h-11 items-center gap-3 text-sm font-semibold text-ink">
        <input
          type="checkbox"
          name="featured"
          defaultChecked={values.featured}
          className="h-5 w-5 accent-brand"
        />
        Gợi ý khi mở chat
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={isPending} className={primaryButtonClass}>
          {isPending ? "Đang lưu..." : isEditing ? "Lưu thay đổi" : "Tạo câu hỏi"}
        </button>
        <ActionMessage state={state} />
      </div>
    </form>
  );
}
