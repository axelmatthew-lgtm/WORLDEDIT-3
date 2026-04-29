import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BadgeCheck, Globe2, MapPin, ShieldCheck, Target } from 'lucide-react'
import './ujen.css'

const assets = {
  logo: '/ujen/logo.png',
  footerLogo: '/ujen/logo-footer.png',
  heroA: '/ujen/slider-03.jpg',
  heroB: '/ujen/slider-04.jpg',
  application: '/ujen/opening-image.jpg',
  productA: '/ujen/product-01.jpg',
  productB: '/ujen/product-02.jpg',
  productC: '/ujen/product-03.jpg',
}

const company = {
  name: 'UJEN',
  nameFull: 'UJEN Co., Ltd.',
  founded: '1994',
  certifications: ['ISO 9001', 'REACH', 'RoHS'],
  exportRatio: '20%',
  exportRegions: ['Asia', 'Europe', 'Taiwan', 'Pacific (AU/NZ)'],
  buyerTypes: ['International distributors', 'OEM/ODM brands', 'Factory engineers / Technical buyers'],
  buyerRegions: ['Europe', 'Pacific (AU/NZ)', 'Asia', 'North America', 'South America', 'Middle East', 'Taiwan'],
  applications: ['Fitness equipment', 'Medical devices', 'Audio / AV equipment', 'Industrial control panels', 'Automotive', 'Aerospace', 'Semiconductor tooling'],
}

const products = [
  {
    id: '01',
    titleCn: '雙色塑膠緊固旋鈕螺絲',
    titleEn: 'Dual-color knob screws',
    image: assets.productA,
    summaryCn: '全球首創雙色結構，將中心色圓與外圈色環組合成高辨識手轉螺絲方案。',
    summaryEn: 'An original dual-color knob architecture that turns fastening hardware into a visual and functional brand element.',
    points: ['196 base combinations', 'CI color customization', '4 top-form options', 'OEM / ODM ready'],
  },
  {
    id: '02',
    titleCn: '彈簧拉銷',
    titleEn: 'Spring plungers',
    image: assets.productC,
    summaryCn: '快速定位與重複調整結構位置，不需工具即可完成插拔定位。',
    summaryEn: 'Fast positioning components for repeated adjustment, locking, and release without tools.',
    points: ['Quick re-positioning', 'Safety-oriented variants', 'Automation compatible', 'Frequent-use durability'],
  },
  {
    id: '03',
    titleCn: '快速調整萬向把手',
    titleEn: 'Adjustable clamping handles',
    image: assets.productB,
    summaryCn: '可空轉調角，適合空間有限或需要頻繁鎖固定位的工業設備。',
    summaryEn: 'Repositionable handles for angle-sensitive tightening in compact industrial assemblies.',
    points: ['Metal and polymer options', 'Ergonomic grip', 'Heavy-duty locking', 'Multi-angle operation'],
  },
  {
    id: '04',
    titleCn: '控制旋鈕',
    titleEn: 'Control knobs',
    image: assets.application,
    summaryCn: '強化操作手感與視覺辨識，支援共同開發與外觀延伸。',
    summaryEn: 'Control interfaces developed for tactile confidence, visual clarity, and design integration.',
    points: ['Co-development support', 'Brand color adaptation', 'User-interface focus', 'Medical / audio / panel use'],
  },
]

const content = {
  en: {
    topNote: 'Taiwan-built fastening components for industrial products that need better usability, consistency, and visual integration.',
    languageLabel: 'EN',
    back: 'Back',
    heroEyebrow: 'Industrial Taiwan Exhibitor Landing',
    heroTitle: 'Fastening components engineered for operation, not just assembly.',
    heroBody:
      'UJEN develops knob screws, adjustable handles, spring plungers, and control knobs for manufacturers that need intuitive operation, repeatable fastening performance, and scalable Taiwan-based production.',
    primaryCta: 'Explore Product System',
    secondaryCta: 'See Buyer Fit',
    statLabels: ['Founded', 'Export Ratio', 'Core Market Reach'],
    profileTitle: 'Why buyers specify UJEN',
    profileBody:
      'Rooted in precision mold engineering and backed by nearly five decades of product development experience, UJEN combines tooling stability, fast customization response, and design-aware component development for OEM and industrial programs.',
    profileCards: [
      ['Differentiation', 'Quality-first fastening components with design integration and customization depth.'],
      ['Priority', 'Expand into flagship customer programs where the fastening component directly affects the product experience.'],
      ['Marketing', 'English materials ready and aligned for international distributor and OEM outreach.'],
    ],
    architectureEyebrow: 'System View',
    architectureTitle: 'A fastening portfolio built around real adjustment behavior',
    architectureBody:
      'The product line is designed for machinery and equipment where operators repeatedly tighten, release, position, or fine-tune components by hand. That puts ergonomics, tactile feel, visual recognition, and durability on the critical path.',
    productEyebrow: 'Featured Lines',
    productTitle: 'Four core lines from the onboarding set',
    productBody:
      'Each line can be positioned as a standard part, an appearance-upgraded variant, or an OEM / ODM program depending on buyer requirements.',
    applicationEyebrow: 'Applications',
    applicationTitle: 'Where UJEN components create operational value',
    applicationBody:
      'These parts matter most when users adjust products frequently, where assembly speed, safe positioning, and visual clarity affect the equipment experience.',
    buyersEyebrow: 'Buyer Fit',
    buyersTitle: 'Commercial fit for global industrial buyers',
    buyersBody:
      'The intake profile is clearly aimed at overseas distributors, OEM/ODM brands, and technical buyers evaluating Taiwan partners for specialized fastening components.',
    companyTitle: 'Company profile',
    descriptions: [
      'UJEN is a Taiwan-based fastening brand focused on knob fasteners and tool-free locking components. Its portfolio spans knob screws, thumb nuts, spring plungers, adjustable handles, and related fastening parts used across fitness, medical, automotive, aerospace, and semiconductor-adjacent industrial applications.',
      'The company positions precision mold capability as the backbone of its manufacturing model. That matters because buyers in these categories are not only selecting by thread size or form factor; they are also evaluating repeatability, appearance control, tactile feel, and how quickly a supplier can move from standard configuration to custom variation.',
      'For industrial teams trying to reduce tool dependency and improve operating efficiency, UJEN offers fastening solutions that are easier to identify, easier to manipulate, and easier to integrate into higher-value equipment design.',
    ],
    ctaTitle: 'Looking for fastening parts that improve the product experience?',
    ctaBody:
      'UJEN is positioned for industrial buyers who need Taiwan-made components with stable tooling, customization support, and clear application logic.',
    ctaPrimary: 'Request Product Discussion',
    ctaSecondary: 'Taiwan Manufacturing',
    footer: 'Landing concept based on organizer intake and exhibitor onboarding copy.',
  },
  cn: {
    topNote: '台灣製造的緊固零件方案，聚焦於更好的操作體驗、一致性與產品整合。',
    languageLabel: '中文',
    back: '返回',
    heroEyebrow: 'Industrial Taiwan Exhibitor Landing',
    heroTitle: '不是只為了固定，而是為了更好的操作。',
    heroBody:
      'UJEN 專注於旋鈕螺絲、可調把手、彈簧拉銷與控制旋鈕，服務需要直覺操作、穩定鎖固與台灣量產支援的設備與工業品牌。',
    primaryCta: '查看產品系統',
    secondaryCta: '查看買家匹配',
    statLabels: ['成立年份', '出口比例', '主要市場覆蓋'],
    profileTitle: '買家為什麼會選擇 UJEN',
    profileBody:
      'UJEN 以精密模具技術為基礎，結合近 50 年產品開發經驗，在工具穩定性、客製反應速度與設計導向的零件開發之間取得平衡，適合 OEM 與工業設備專案導入。',
    profileCards: [
      ['差異化', '以品質為核心，兼顧設計整合與客製深度的緊固零件。'],
      ['拓展重點', '鎖定會直接用到緊固件、且重視操作體驗的標竿客戶與設備品牌。'],
      ['行銷條件', '已具備英文素材，可對接國際通路與 OEM/ODM 採購溝通。'],
    ],
    architectureEyebrow: 'System View',
    architectureTitle: '圍繞實際操作行為而設計的緊固產品組合',
    architectureBody:
      '這套產品不是單純追求固定功能，而是針對需要反覆鎖緊、鬆開、定位與微調的設備情境，強化人因手感、視覺辨識與長期耐用性。',
    productEyebrow: 'Featured Lines',
    productTitle: '從 onboarding 內容整理出的四大核心產品線',
    productBody:
      '每一條產品線都可以依買家需求定位為標準品、外觀升級款，或延伸成 OEM / ODM 客製專案。',
    applicationEyebrow: 'Applications',
    applicationTitle: 'UJEN 零件真正創造操作價值的場景',
    applicationBody:
      '當設備需要頻繁調整、快速拆裝、安全定位與高辨識度操作介面時，這些零件就不是配角，而是使用體驗的一部分。',
    buyersEyebrow: 'Buyer Fit',
    buyersTitle: '適合全球工業採購與技術型買家',
    buyersBody:
      '從 intake 內容來看，UJEN 的對象很明確：海外通路商、OEM/ODM 品牌，以及正在尋找台灣專業緊固件夥伴的技術與工程採購。',
    companyTitle: '公司定位',
    descriptions: [
      'UJEN 是台灣旋鈕緊固件品牌，產品涵蓋旋鈕螺絲、手轉螺帽、彈簧拉銷、可調把手與控制旋鈕等免工具鎖固零件，應用延伸至健身器材、醫療設備、汽車、航太與半導體周邊產業。',
      '其核心優勢來自精密模具技術與台灣製造體系。對買家而言，這不只是尺寸與牙規的選擇問題，更牽涉到外觀一致性、操作手感、耐久度，以及客製開發的穩定執行能力。',
      '對希望降低工具依賴、提升組裝效率並強化設備識別度的團隊來說，UJEN 提供的是更容易辨識、更容易操作，也更容易整合到高價值設備中的緊固解決方案。',
    ],
    ctaTitle: '正在找能提升產品體驗的緊固零件嗎？',
    ctaBody:
      'UJEN 適合需要台灣製造、模具穩定、可支援客製並且有明確應用邏輯的工業買家。',
    ctaPrimary: '洽談產品需求',
    ctaSecondary: 'Taiwan Manufacturing',
    footer: '本頁為依據 organizer intake 與 exhibitor onboarding 內容整理的 landing page 概念稿。',
  },
}

function ProductCard({ item, language }) {
  const isCn = language === 'cn'

  return (
    <article className="ujen-product-card">
      <div className="ujen-product-image-wrap">
        <img src={item.image} alt={isCn ? item.titleCn : item.titleEn} className="ujen-product-image" />
      </div>
      <div className="ujen-product-topline">
        <span>{item.id}</span>
        <h3>{isCn ? item.titleCn : item.titleEn}</h3>
      </div>
      <p>{isCn ? item.summaryCn : item.summaryEn}</p>
      <ul>
        {item.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  )
}

export default function UjenPage() {
  const navigate = useNavigate()
  const [language, setLanguage] = useState('en')
  const t = content[language]

  const stats = useMemo(
    () => [company.founded, company.exportRatio, `${company.exportRegions.length} regions`],
    [],
  )

  return (
    <div className="ujen-page">
      <div className="ujen-noise" />
      <div className="ujen-shell">
        <header className="ujen-header">
          <div className="ujen-brandlock">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="ujen-back-btn"
            >
              <ArrowLeft size={13} />
              Back
            </button>
            <div className="ujen-brandmark">
              <img src={assets.logo} alt="UJEN logo" />
            </div>
          </div>
          <div className="ujen-language">
            <Globe2 size={14} />
            <button type="button" className={language === 'en' ? 'is-active' : ''} onClick={() => setLanguage('en')}>
              EN
            </button>
            <button type="button" className={language === 'cn' ? 'is-active' : ''} onClick={() => setLanguage('cn')}>
              中文
            </button>
          </div>
        </header>

        <main className="ujen-main">
          <section className="ujen-ticker" aria-label="Brand highlights">
            <div className="ujen-ticker-track">
              <span>KNOB FASTENERS</span>
              <span>SPRING PULL PINS</span>
              <span>ADJUSTABLE HANDLES</span>
              <span>CONTROL KNOBS</span>
              <span>TAIWAN MANUFACTURING</span>
              <span>ISO 9001</span>
            </div>
          </section>

          <section className="ujen-hero">
            <div className="ujen-hero-copy">
              <p className="ujen-kicker">{t.heroEyebrow}</p>
              <h1>{t.heroTitle}</h1>
              <p className="ujen-lead">{t.heroBody}</p>
              <div className="ujen-actions">
                <a href="#products" className="ujen-button ujen-button-primary">
                  {t.primaryCta}
                  <ArrowRight size={16} />
                </a>
                <a href="#buyers" className="ujen-button ujen-button-secondary">
                  {t.secondaryCta}
                </a>
              </div>
              <p className="ujen-top-note">{t.topNote}</p>

              <div className="ujen-micro-facts">
                <span>Founded {company.founded}</span>
                <span>{company.certifications.join(' / ')}</span>
                <span>Export ratio {company.exportRatio}</span>
              </div>
            </div>

            <div className="ujen-hero-panel">
              <div className="ujen-hero-montage">
                <div className="ujen-montage-image ujen-montage-image-main">
                  <img src={assets.heroA} alt="Knob fasteners in use" />
                </div>
                <div className="ujen-montage-image ujen-montage-image-tilt">
                  <img src={assets.heroB} alt="Spring pull pins" />
                </div>
                <article className="ujen-signal-card ujen-signal-card-float">
                  <span>Certifications</span>
                  <strong>{company.certifications.join(' · ')}</strong>
                </article>
                <article className="ujen-signal-card ujen-signal-card-score">
                  <span>Profile signal</span>
                  <strong>45+</strong>
                  <p>Years of know-how presented through a sharper, more application-led fastening story.</p>
                </article>
              </div>
            </div>
          </section>

          <section className="ujen-stats">
            {stats.map((value, index) => (
              <article key={t.statLabels[index]} className="ujen-stat-card">
                <span>{t.statLabels[index]}</span>
                <strong>{value}</strong>
              </article>
            ))}
          </section>

          <section className="ujen-profile">
            <div className="ujen-section-head">
              <p>{t.profileTitle}</p>
              <h2>{company.nameFull}</h2>
            </div>
            <div className="ujen-profile-layout">
              <article className="ujen-profile-text">
                <p>{t.profileBody}</p>
              </article>
              <div className="ujen-profile-cards">
                {t.profileCards.map(([title, body]) => (
                  <article key={title} className="ujen-profile-card">
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="ujen-architecture">
            <div className="ujen-section-head">
              <p>{t.architectureEyebrow}</p>
              <h2>{t.architectureTitle}</h2>
            </div>
            <p className="ujen-section-body">{t.architectureBody}</p>
            <div className="ujen-architecture-grid">
              <article>
                <BadgeCheck size={18} />
                <h3>Design integration</h3>
                <p>Components are treated as visible interface elements, not hidden hardware.</p>
              </article>
              <article>
                <ShieldCheck size={18} />
                <h3>Stable tooling</h3>
                <p>Precision mold capability supports consistency across mass production and customized variants.</p>
              </article>
              <article>
                <Target size={18} />
                <h3>Application logic</h3>
                <p>Each line maps cleanly to frequent-adjustment equipment and operator-facing mechanisms.</p>
              </article>
            </div>
          </section>

          <section id="products" className="ujen-products">
            <div className="ujen-section-head">
              <p>{t.productEyebrow}</p>
              <h2>{t.productTitle}</h2>
            </div>
            <p className="ujen-section-body">{t.productBody}</p>
            <div className="ujen-product-grid">
              {products.map((item) => (
                <ProductCard key={item.id} item={item} language={language} />
              ))}
            </div>
          </section>

          <section className="ujen-applications">
            <div className="ujen-section-head">
              <p>{t.applicationEyebrow}</p>
              <h2>{t.applicationTitle}</h2>
            </div>
            <div className="ujen-application-layout">
              <div>
                <p className="ujen-section-body">{t.applicationBody}</p>
                <div className="ujen-chip-grid">
                  {company.applications.map((application) => (
                    <span key={application} className="ujen-chip">
                      {application}
                    </span>
                  ))}
                </div>
              </div>
              <div className="ujen-application-visual">
                <img src={assets.application} alt="UJEN product applications" />
              </div>
            </div>
          </section>

          <section id="buyers" className="ujen-buyers">
            <div className="ujen-section-head">
              <p>{t.buyersEyebrow}</p>
              <h2>{t.buyersTitle}</h2>
            </div>
            <p className="ujen-section-body">{t.buyersBody}</p>
            <div className="ujen-buyer-columns">
              <article className="ujen-buyer-card">
                <div className="ujen-card-label">
                  <Target size={15} />
                  Buyer Types
                </div>
                <ul>
                  {company.buyerTypes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
              <article className="ujen-buyer-card">
                <div className="ujen-card-label">
                  <Globe2 size={15} />
                  Buyer Regions
                </div>
                <ul>
                  {company.buyerRegions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>
          </section>

          <section className="ujen-company">
            <div className="ujen-section-head">
              <p>{t.companyTitle}</p>
              <h2>Precision molds, scalable output, and tool-free efficiency</h2>
            </div>
            <div className="ujen-company-layout">
              <div className="ujen-company-stamp">
                <span>UJEN</span>
                <strong>ENGINEERED FOR REPEATED HUMAN USE</strong>
              </div>
              <div className="ujen-copy-columns">
                {t.descriptions.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </section>

          <section className="ujen-cta">
            <div>
              <p className="ujen-kicker">{t.ctaSecondary}</p>
              <h2>{t.ctaTitle}</h2>
              <p>{t.ctaBody}</p>
            </div>
            <div className="ujen-cta-actions">
              <a href="mailto:info@handletaiwan.com" className="ujen-button ujen-button-primary">
                {t.ctaPrimary}
              </a>
              <div className="ujen-contact-stack">
                <span>
                  <MapPin size={14} />
                  Taiwan
                </span>
                <span>
                  <ShieldCheck size={14} />
                  {company.certifications.join(' · ')}
                </span>
              </div>
            </div>
          </section>
        </main>

        <footer className="ujen-footer">
          <div className="ujen-footer-brand">
            <img src={assets.footerLogo} alt="UJEN footer logo" />
            <p>{t.footer}</p>
          </div>
          <span>{content[language].languageLabel}</span>
        </footer>
      </div>
    </div>
  )
}
