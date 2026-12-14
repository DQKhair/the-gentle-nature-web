import type { ProductTextFieldSpec } from "../productFormFields";
import { AdminField } from "./AdminField";
import { inputClass } from "./adminStyles";

/** One text field of the product form: an input, or a textarea when the spec has rows. */
export function ProductTextField({
  spec,
  value,
}: {
  spec: ProductTextFieldSpec;
  value: string;
}) {
  const id = `product-${spec.name}`;
  return (
    <AdminField label={spec.label} htmlFor={id} hint={spec.hint}>
      {spec.rows ? (
        <textarea
          id={id}
          name={spec.name}
          defaultValue={value}
          rows={spec.rows}
          required={spec.required}
          className={inputClass}
        />
      ) : (
        <input
          id={id}
          name={spec.name}
          defaultValue={value}
          required={spec.required}
          inputMode={spec.inputMode}
          className={inputClass}
        />
      )}
    </AdminField>
  );
}
