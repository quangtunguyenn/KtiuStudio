"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { SERVICES } from "@/lib/content";
import { Select } from "./select";

export function BookingForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    const body = Object.fromEntries(new FormData(form));
    const res = await api<{ id: string }>("/api/bookings", { method: "POST", body: JSON.stringify(body) });
    if (res.ok) {
      setState("done");
      form.reset();
    } else {
      setState("error");
      setMsg(res.error);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label><span>Họ và tên</span><input name="name" required placeholder="Nhập họ và tên của bạn" /></label>
      <label><span>Số điện thoại / Zalo</span><input name="phone" required inputMode="tel" placeholder="09xx xxx xxx" /></label>
      <Select name="service" label="Dịch vụ quan tâm" options={[...SERVICES.map((x) => x.name), "Gói trọn gói"]} />
      <label><span>Ngày dự kiến</span><input name="date" type="date" /></label>
      <label className="full"><span>Lời nhắn</span><textarea name="note" rows={3} placeholder="Địa điểm, phong cách mong muốn…" /></label>
      <div className="full form-consent">
        <label className="consent-check">
          <input type="checkbox" name="agree" required />
          <span>Tôi đã đọc và đồng ý với điều khoản và chính sách riêng tư</span>
        </label>
        <a className="consent-link" href="/dieu-khoan" target="_blank" rel="noopener">Điều khoản và chính sách riêng tư</a>
      </div>
      <button className="btn btn-solid full" disabled={state === "sending"} data-magnetic="">
        {state === "sending" ? "Đang gửi…" : "Gửi yêu cầu đặt lịch"}
      </button>
      {state === "done" && <p className="form-note">Cảm ơn bạn! Ktiu Studio sẽ liên hệ sớm nhất.</p>}
      {state === "error" && <p className="form-note err">{msg || "Có lỗi xảy ra, vui lòng thử lại."}</p>}
    </form>
  );
}
