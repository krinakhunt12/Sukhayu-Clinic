import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const BLOCKED_PATH_RE = /(\/\.(env|git|htaccess|htpasswd)|wp-admin|wp-login\.php|xmlrpc\.php|phpmyadmin|etc\/passwd|\.\.)/i;

const RATE_WINDOW_MS = 60_000;
const MAX_POST_PER_WINDOW = 20;
const hits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_POST_PER_WINDOW;
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (BLOCKED_PATH_RE.test(pathname)) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  if (req.method === "POST" || req.method === "PUT" || req.method === "DELETE" || req.method === "PATCH") {
    const origin = req.headers.get("origin");
    const host = req.headers.get("host");
    if (origin && host) {
      try {
        const originHost = new URL(origin).host;
        if (originHost !== host) {
          return NextResponse.json({ error: "Cross-origin request blocked." }, { status: 403 });
        }
      } catch {
        return NextResponse.json({ error: "Invalid origin header." }, { status: 403 });
      }
    }

    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429, headers: { "Retry-After": "60" } },
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

