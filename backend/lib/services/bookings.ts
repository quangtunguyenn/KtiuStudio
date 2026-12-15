export type BookingInput = { name: string; phone: string; service: string; date?: string; note?: string };

export function parseBooking(raw: unknown): { value: BookingInput } | { error: string } {
  if (!raw || typeof raw !== "object") return { error: "Dữ liệu không hợp lệ" };
  const r = raw as Record<string, unknown>;
  const s = (k: string, max: number) => (typeof r[k] === "string" ? (r[k] as string).trim().slice(0, max) : "");
  const name = s("name", 100);
  const phone = s("phone", 20);
  if (!name) return { error: "Vui lòng nhập họ tên" };
  if (!/^[0-9+\s.-]{8,16}$/.test(phone)) return { error: "Số điện thoại không hợp lệ" };
  return { value: { name, phone, service: s("service", 120), date: s("date", 10) || undefined, note: s("note", 1000) || undefined } };
}

// TODO: lưu DB (Vercel Postgres/Supabase…) hoặc gửi email/Zalo/Telegram tại đây.
export async function createBooking(input: BookingInput) {
  const id = crypto.randomUUID();
  console.log("[booking]", id, input.service, input.date ?? "");
  return { id };
}
