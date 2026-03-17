import { NextResponse } from "next/server";

const LAMBDA_URL =
  "https://x2rdbaxphlsfdxftl5u5pzspa40domrl.lambda-url.us-west-2.on.aws/";

function extractText(value: unknown): string | null {
  if (typeof value === "string" && value.trim()) {
    return value.trim();
  }

  if (!value || typeof value !== "object") {
    return null;
  }

  const record = value as Record<string, unknown>;
  const directCandidates = [
    record.error,
    record.message,
    record.Message,
    record.details,
    record.detail,
  ];

  for (const candidate of directCandidates) {
    if (typeof candidate === "string" && candidate.trim()) {
      return candidate.trim();
    }
  }

  if (typeof record.body === "string" && record.body.trim()) {
    return record.body.trim();
  }

  if ("upstream" in record) {
    return extractText(record.upstream);
  }

  return null;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const res = await fetch(LAMBDA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const contentType = res.headers.get("content-type") || "";
    const payload = contentType.includes("application/json")
      ? await res.json()
      : await res.text();

    if (!res.ok) {
      const errorMessage =
        extractText(payload) ??
        `Weather recommendation service failed with ${res.status} ${res.statusText}.`;

      return NextResponse.json(
        {
          error: errorMessage,
          status: res.status,
          upstream: payload,
        },
        { status: res.status }
      );
    }

    if (contentType.includes("application/json")) {
      return NextResponse.json(payload, { status: res.status });
    }

    return new NextResponse(
      typeof payload === "string" ? payload : JSON.stringify(payload),
      {
        status: res.status,
        headers: {
          "Content-Type": contentType || "text/plain; charset=utf-8",
        },
      }
    );
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Methods": "POST,OPTIONS",
    },
  });
}
