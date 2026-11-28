/**
 * Converts data/products.xlsx (the temporary "database") into JSON files under src/data/.
 * Sheet "products" -> src/data/products.json, sheet "chat" -> src/data/chat.json.
 * Run with: npm run data:build
 */
import ExcelJS from "exceljs";
import { access, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { parseChatRows } from "../src/features/chat/data/parseChatSheet.ts";
import { categoryIds } from "../src/features/shop/categories.ts";
import {
  parseProductRows,
  type SheetRow,
} from "../src/features/shop/data/parseProductSheet.ts";

const SOURCE = new URL("../data/products.xlsx", import.meta.url);
const DATA_DIR = new URL("../src/data/", import.meta.url);
const PUBLIC_DIR = new URL("../public/", import.meta.url);

const workbook = new ExcelJS.Workbook();
await workbook.xlsx.readFile(fileURLToPath(SOURCE));

function readSheet(name: string): SheetRow[] {
  const sheet = workbook.getWorksheet(name);
  if (!sheet)
    throw new Error(`Không tìm thấy sheet "${name}" trong data/products.xlsx`);
  const headers = (sheet.getRow(1).values as unknown[]).map((value) =>
    String(value ?? "").trim(),
  );
  const rows: SheetRow[] = [];
  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const record: SheetRow = {};
    headers.forEach((header, column) => {
      if (header) record[header] = row.getCell(column).text;
    });
    rows.push(record);
  });
  return rows;
}

async function writeJson(fileName: string, data: object) {
  await writeFile(
    new URL(fileName, DATA_DIR),
    `${JSON.stringify(data, null, 2)}\n`,
    "utf8",
  );
}

const products = parseProductRows(readSheet("products"), categoryIds);

const missingImages: string[] = [];
for (const product of products) {
  for (const image of product.images) {
    try {
      await access(new URL(image.src.slice(1), PUBLIC_DIR));
    } catch {
      missingImages.push(`${product.slug}: ${image.src}`);
    }
  }
}
if (missingImages.length)
  throw new Error(
    `Không tìm thấy ảnh trong public/:\n- ${missingImages.join("\n- ")}`,
  );

const topics = parseChatRows(
  readSheet("chat"),
  products.map((product) => product.slug),
);

await writeJson("products.json", { products });
await writeJson("chat.json", { topics });
console.log(
  `Đã ghi ${products.length} sản phẩm vào src/data/products.json và ${topics.length} câu hỏi vào src/data/chat.json`,
);
