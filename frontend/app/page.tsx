import { Photo, Split } from "@/components/photo";
import { DressRail } from "@/components/dress-rail";
import { SocialIcon } from "@/components/social-icon";
import { ZALO } from "@/components/floating-contact";
import { BranchMap } from "@/components/branch-map";
import { MapSection } from "@/components/map-section";
import { BookingForm } from "@/components/booking-form";
import { fmtNum } from "@/lib/format";
import { pic, TRIO, HERO } from "@/lib/pictures";
import { DRESSES, SOCIAL, STATS, PACKAGES, SERVICES, SITE } from "@/lib/content";

export default function Home() {
  return (
    <main id="top">
      {/* HERO */}
      <section className="hero">
        <p className="eyebrow" data-reveal="">Wedding · Bridal · Prewedding — {SITE.city}</p>
        <Split as="h1" className="hero-title" text="KTIU *Studio*" />
        <div className="hero-strip">
          <div className="strip-track">
            {HERO.map((h, i) => (
              <Photo key={i} src={h.src} focus={h.focus} tone={i} ratio="3/4.3" className="strip-item" parallax={false} eager />
            ))}
          </div>
        </div>
        <div className="hero-shade" aria-hidden />
        <p className="hero-cap">Mỗi khoảnh khắc là một <em>câu chuyện</em></p>
      </section>

      {/* TOÀN CẢNH — chỉ hiện trên mobile, ảnh trượt ngang theo scroll */}
      <section className="pan" aria-hidden>
        <div className="pan-track">
          <img src={HERO[2].src} alt="" loading="eager" decoding="async" />
        </div>
        <p className="pan-cap">Mỗi khoảnh khắc là một <em>câu chuyện</em></p>
      </section>

      {/* GIỚI THIỆU */}
      <section className="intro wrap">
        <div className="intro-text">
          <Split as="h2" className="h-xl" text="CÂU CHUYỆN *của bạn* ĐƯỢC KỂ BẰNG ÁNH SÁNG" />
          <p data-reveal="">
            Studio có xưởng áo cưới riêng, phòng makeup và phòng chụp với nhiều bối cảnh, từ phông trắng xám tối giản đến nền màu trầm sang trọng.
            Ekip nhiếp ảnh, makeup và tư vấn đồng hành cùng bạn từ lúc dựng concept, chọn đạo cụ đến khi nhận thành phẩm — để câu chuyện của hai người được kể đúng chất riêng.
          </p>
          <a href="#dich-vu" className="btn" data-magnetic="" data-reveal="">Khám phá dịch vụ</a>
        </div>
        <div className="intro-img"><Photo src="/images/moi-khoanh-khac.jpg" tone={2} ratio="2/3" /></div>
      </section>

      <section className="collage wrap">
        <div data-float="50"><Photo src={TRIO[0]} tone={3} ratio="3/4" /></div>
        <div data-float="-30" className="collage-mid"><Photo src={TRIO[1]} tone={0} ratio="3/4.4" /></div>
        <div data-float="70"><Photo src={TRIO[2]} tone={4} ratio="3/4" /></div>
      </section>

      {/* VỀ CHÚNG TÔI — gọn trong 1 màn hình; số liệu ở lib/content.ts */}
      <section className="ab" id="ve-chung-toi">
        <div className="ab-in wrap">
          <div className="ab-mapwrap" data-reveal=""><BranchMap /></div>
          <div className="ab-right">
            <p className="eyebrow" data-reveal="">Về chúng tôi</p>
            <p className="ab-lead" data-reveal="">
              KTIU Studio là thương hiệu dịch vụ cưới tại Phú Nhuận, TP.HCM, có chi nhánh ở Cần Thơ, với slogan{" "}
              <span className="ab-slogan">&quot;Uy Tín Tạo Nên <em>Thương Hiệu</em> – Dịch Vụ Cưới Hàng Đầu&quot;.</span>
              {" "}Studio hoạt động trong ngành cưới nhiều năm và theo ba mảng chính: Wedding – Dress – Makeup, tức chụp ảnh cưới, áo cưới và trang điểm cô dâu. Studio theo đuổi vẻ đẹp tinh giản, sang trọng và &quot;vượt thời gian&quot; cho từng cô dâu.
            </p>
            <ul className="ab-stats">
              {STATS.map((st) => (
                <li key={st.label} className="ab-stat" data-reveal="">
                  <p className="ab-num"><span data-count={st.value} data-decimals={st.decimals ?? 0}>{fmtNum(st.value, st.decimals ?? 0)}</span>{st.suffix && <small>{st.suffix}</small>}</p>
                  <h3>{st.label}</h3>
                </li>
              ))}
            </ul>
            <div className="ab-bottom" data-reveal="">
              <ul className="ab-social">
                {SOCIAL.map((st) => (
                  <li key={st.label}>
                    <p className="ab-num"><span data-count={st.value} data-decimals={st.decimals ?? 0}>{fmtNum(st.value, st.decimals ?? 0)}</span>{st.suffix && <small>{st.suffix}</small>}</p>
                    <h3>{st.label}</h3>
                  </li>
                ))}
              </ul>
              <a href="#dat-lich" className="btn btn-light" data-magnetic="">Đặt lịch tư vấn →</a>
            </div>
          </div>
        </div>
      </section>

      {/* DỊCH VỤ */}
      <section className="svc wrap" id="dich-vu">
        <p className="eyebrow center">Dịch vụ</p>
        <Split as="h2" className="h-xl center" text="TRỌN VẸN *từng khoảnh khắc* NGÀY CƯỚI" />
        <p className="svc-lead center">Từ concept, trang phục, trang điểm đến thành phẩm — một ekip đồng hành cùng bạn trong từng bước, để câu chuyện của hai người được kể đúng với chính mình.</p>
        <div className="svc-wrap">
          <div className="svc-stage" aria-hidden>
            {SERVICES.map((s) => (
              <div key={s.name} className="svc-img"><img src={s.image} alt="" loading="lazy" decoding="async" /></div>
            ))}
            <span className="svc-count"><b>01</b> / {String(SERVICES.length).padStart(2, "0")}</span>
          </div>
          <ol className="svc-items">
            {SERVICES.map((s, i) => (
              <li key={s.name} className="svc-item">
                <img className="svc-item-img" src={s.image} alt="" loading="lazy" decoding="async" />
                <span className="svc-no">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="svc-name">{s.name}</h3>
                <p className="svc-desc">{s.desc}</p>
                <a href="#dat-lich" className="link-u">Đặt lịch tư vấn →</a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* BỘ SƯU TẬP — cuộn ngang */}
      <section className="hg" id="bo-suu-tap">
        <div className="hg-pin">
          <div className="hg-track">
            <div className="hg-intro">
              <p className="eyebrow">Bộ sưu tập</p>
              <h2 className="h-xl">Khoảnh khắc <em>đáng nhớ</em></h2>
            </div>
            {[5, 46, 16, 30, 70, 85, 58, 64].map((n, i) => (
              <figure key={i} className={`hg-item hg-${i % 3}`}>
                <Photo src={pic(n)} tone={i} ratio={i % 3 === 1 ? "4/3" : i % 3 === 2 ? "3/4.4" : "3/4"} color clip={false} eager />
                <figcaption>Nº {String(i + 1).padStart(2, "0")}</figcaption>
              </figure>
            ))}
          </div>
          <div className="hg-bar"><i /></div>
        </div>
      </section>

      {/* CATALOGUE VÁY — thanh rail */}
      <DressRail dresses={DRESSES} />

      {/* BANNER ZOOM */}
      <section className="banner" data-zoom="">
        <Photo src={pic(34)} tone={5} ratio="21/9" parallax />
        <Split as="h2" className="banner-text" text="TIMELESS *luxury.*" />
      </section>

      {/* GÓI DỊCH VỤ */}
      <section className="pk wrap" id="goi-dich-vu">
        <Split as="h2" className="h-xl center" text="CÁC *gói* DỊCH VỤ" />
        <div className="pk-grid">
          {PACKAGES.map((p, i) => (
            <article key={p.no} className={`pk-card${p.featured ? " pk-feat" : ""}`} data-reveal="" data-delay={i * 0.12}>
              <span className="pk-no">{p.no}</span>
              <h3>{p.name}</h3>
              <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
              <a href="#dat-lich" className="link-u">Nhận báo giá →</a>
            </article>
          ))}
        </div>
      </section>

      {/* ĐẶT LỊCH */}
      <section className="book wrap" id="dat-lich">
        <div className="book-info">
          <Split as="h2" className="h-xl" text="ĐẶT LỊCH *online*" />
          <div className="book-body">          <p data-reveal="">Để lại thông tin, Ktiu Studio sẽ liên hệ tư vấn và xác nhận lịch cho bạn.</p>
            <ul className="contact" data-reveal="">
              <li><span>Hotline</span><span className="ct-val"><a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a> · <a href={`tel:${SITE.phone2}`}>{SITE.phone2Display}</a></span></li>
              {SITE.branches.map((b) => <li key={b.name}><span>{b.name}</span><a href={SITE.maps} target="_blank" rel="noreferrer">{b.address}</a></li>)}
              <li><span>Giờ mở cửa</span><span className="ct-val">{SITE.hours}</span></li>
              <li><span>Mạng xã hội</span><span className="ct-val ct-soc">
                <a href={SITE.facebook} target="_blank" rel="noreferrer"><SocialIcon name="facebook" size={17} />Facebook</a>
                <a href={SITE.instagram} target="_blank" rel="noreferrer"><SocialIcon name="instagram" size={17} />Instagram</a>
                <a href={SITE.tiktok} target="_blank" rel="noreferrer"><SocialIcon name="tiktok" size={16} />TikTok</a>
              </span></li>
            </ul>
          </div>
        </div>
        <div className="book-form" data-reveal=""><BookingForm /></div>
      </section>

      <MapSection />

      <footer className="ftr">
        <Split as="p" className="ftr-word" text="KTIU *Studio*" />
        <div className="ftr-row wrap">
          <span>© {new Date().getFullYear()} Ktiu Studio — {SITE.city}</span>
          <a href={SITE.facebook} target="_blank" rel="noreferrer" className="ftr-soc"><SocialIcon name="facebook" size={15} />Facebook</a>
          <a href={SITE.zalo} target="_blank" rel="noreferrer" className="ftr-soc"><span className="soc-ic soc-zalo">{ZALO}</span>Zalo</a>
          <a href={SITE.instagram} target="_blank" rel="noreferrer" className="ftr-soc"><SocialIcon name="instagram" size={15} />Instagram</a>
          <a href={SITE.tiktok} target="_blank" rel="noreferrer" className="ftr-soc"><SocialIcon name="tiktok" size={14} />TikTok</a>
          <a href="#top">Lên đầu trang ↑</a>
        </div>
      </footer>
    </main>
  );
}
