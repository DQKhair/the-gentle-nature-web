import { describe, expect, it } from "vitest";
import { POST } from "./route";

const post = (body: string) => POST(new Request("http://test/api/chat", { method: "POST", body }));

describe("POST /api/chat", () => {
  it("answers a message", async () => {
    const response = await post(JSON.stringify({ message: "phí ship bao nhiêu" }));
    expect(response.status).toBe(200);
    expect((await response.json()).reply.topicId).toBe("shipping-fee");
  });

  it("rejects invalid JSON and invalid bodies with 400", async () => {
    expect((await post("not json")).status).toBe(400);
    expect((await post(JSON.stringify({ message: "" }))).status).toBe(400);
  });
});