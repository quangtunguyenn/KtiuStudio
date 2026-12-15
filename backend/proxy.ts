import { NextRequest, NextResponse } from "next/server";
import { env } from "@/lib/config/env";

// CORS cho toàn bộ /api/* (Next 16: proxy.ts thay middleware.ts)
export function proxy(req: NextRequest) {
  const origin = req.headers.get("origin") ?? "";
  const allowed = env.allowedOrigins.includes(origin);

  const res =
    req.method === "OPTIONS" ? new NextResponse(null, { status: 204 }) : NextResponse.next();

  if (allowed) {
    res.headers.set("Access-Control-Allow-Origin", origin);
    res.headers.set("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
    res.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.headers.set("Vary", "Origin");
  }
  return res;
}

export const config = { matcher: "/api/:path*" };
