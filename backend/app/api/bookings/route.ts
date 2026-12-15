import { fail, ok } from "@/lib/http/response";
import { createBooking, parseBooking } from "@/lib/services/bookings";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = parseBooking(body);
  if ("error" in parsed) return fail(parsed.error, 422);
  return ok(await createBooking(parsed.value), 201);
}
