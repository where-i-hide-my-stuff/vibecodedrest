import { RESTAURANT } from "../data/restaurant";
import { DemoTag, Pattern } from "../components/ui";
import { useApp } from "../lib/store";

export default function About() {
  const { t } = useApp();
  // FAQ structured data helps Google and AI search answer questions about the restaurant.
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <section>
        <div className="wrap about-grid">
          <div>
            <div className="eyebrow">{t.aboutEyebrow}</div>
            <h2 className="disp h1">{t.aboutTitle}</h2>
            <p>{t.aboutP1}</p>
            <p>{t.aboutP2}</p>
            {RESTAURANT.demoInfo && <p><DemoTag>{t.demoAbout}</DemoTag></p>}
          </div>
          <div>
            <div className="hero-plate square" aria-hidden="true">
              <Pattern />
              <div className="big-ar">سفرة</div>
              <div className="cap">{t.photoSlot2}</div>
            </div>
            <div className="values">
              {t.values.map((v) => (
                <div key={v.h}>
                  <b>{v.h}</b>
                  <span className="muted">{v.p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="no-top">
        <div className="wrap faq">
          <h2 className="disp h2">{t.faqTitle}</h2>
          {t.faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />
        </div>
      </section>
    </>
  );
}
