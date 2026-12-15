import { ok } from "@/lib/http/response";
import { getHealth } from "@/lib/services/health";

export const dynamic = "force-dynamic";

export function GET() {
  return ok(getHealth());
}
