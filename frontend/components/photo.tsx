import { Fragment } from "react";

type Props = {
  src?: string;
  alt?: string;
  ratio?: string;
  tone?: number;
  clip?: boolean;
  parallax?: boolean;
  color?: boolean; // ảnh trắng đen, hover ra màu
  eager?: boolean; // tải ngay (ảnh đầu trang); mặc định tải khi cuộn gần tới
  focus?: string; // object-position của ảnh
  zoomSrc?: string; // ảnh thứ hai chồng lên (opacity 0) — dùng khi khung mở rộng
  className?: string;
};

export function Photo({ src, alt = "", ratio = "3/4", tone = 0, clip = true, parallax = true, color = false, eager = false, focus, zoomSrc, className = "" }: Props) {
  return (
    <div className={`ph ${color ? "ph-color" : ""} ${className}`} style={{ aspectRatio: ratio }} {...(clip ? { "data-clip": "" } : {})}>
      <div className="ph-in" {...(parallax ? { "data-parallax": "" } : {})}>
        <div className="ph-media">
          {zoomSrc && <img className="ph-zoom" src={zoomSrc} alt="" decoding="async" />}
          {src ? <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" style={focus ? { objectPosition: focus } : undefined} /> : <div className={`ph-fake tone-${tone % 6}`} />}
        </div>
      </div>
    </div>
  );
}

// "CHỮ *nghiêng* CHỮ" -> mỗi từ nằm trong mặt nạ để animate trượt lên
export function Split({ text, className = "", as: Tag = "span" }: { text: string; className?: string; as?: "h1" | "h2" | "h3" | "span" | "p" }) {
  const words = text.split(" ").filter(Boolean);
  return (
    <Tag className={className} data-split="">
      {words.map((w, i) => {
        const em = w.startsWith("*");
        const clean = w.replace(/\*/g, "");
        return (
          <Fragment key={i}>
            <span className="w"><span className={`wi ${em ? "it" : ""}`}>{clean}</span></span>{" "}
          </Fragment>
        );
      })}
    </Tag>
  );
}
