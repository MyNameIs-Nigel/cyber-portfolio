import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const webhook = "https://example.test/webhook";
const submission = {
  name: " Nigel ",
  company: " Example Co. ",
  method: "email",
  contactValue: " nigel@example.test ",
  message: " Hello from the portfolio. ",
};

function contactRequest(body: string): Request {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
  });
}

describe("POST /api/contact", () => {
  const sendWebhook = vi.fn<typeof fetch>();

  beforeEach(() => {
    sendWebhook.mockReset();
    vi.stubGlobal("fetch", sendWebhook);
    vi.stubEnv("DISCORD_WEBHOOK", webhook);
    vi.stubEnv("TURNSTILE_SECRET_KEY", undefined);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it.each([
    { body: "{", error: "Malformed request body." },
    {
      body: JSON.stringify({ ...submission, contactValue: "invalid-email" }),
      error: "Please provide a valid email.",
    },
  ])("returns 400 for invalid submissions and skips delivery ($error)", async ({ body, error }) => {
    const response = await POST(contactRequest(body));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ ok: false, error });
    expect(sendWebhook).not.toHaveBeenCalled();
  });

  it("delivers trimmed fields with Discord mentions disabled", async () => {
    sendWebhook.mockResolvedValue(new Response(null, { status: 204 }));

    const response = await POST(contactRequest(JSON.stringify(submission)));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(sendWebhook).toHaveBeenCalledExactlyOnceWith(
      webhook,
      expect.objectContaining({ method: "POST" }),
    );
    const request = sendWebhook.mock.calls[0]?.[1];
    expect(JSON.parse(String(request?.body))).toMatchObject({
      allowed_mentions: { parse: [] },
      embeds: [
        {
          fields: [
            expect.objectContaining({ name: "Contact Name", value: "Nigel" }),
            expect.objectContaining({ name: "Company", value: "Example Co." }),
            expect.objectContaining({ name: "Email", value: "nigel@example.test" }),
            expect.objectContaining({ name: "Message", value: "Hello from the portfolio." }),
          ],
        },
      ],
    });
  });

  it("returns 500 when delivery is unconfigured", async () => {
    vi.stubEnv("DISCORD_WEBHOOK", undefined);

    const response = await POST(contactRequest(JSON.stringify(submission)));

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({
      ok: false,
      error: "The contact channel is not configured.",
    });
    expect(sendWebhook).not.toHaveBeenCalled();
  });

  it("returns 502 on a webhook error", async () => {
    sendWebhook.mockResolvedValue(new Response(null, { status: 503 }));

    const response = await POST(contactRequest(JSON.stringify(submission)));

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({
      ok: false,
      error: "The message could not be delivered.",
    });
  });
});
