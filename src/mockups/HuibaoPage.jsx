import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronLeft, Globe2, Phone, ScanSearch, ShieldCheck } from 'lucide-react'
import './huibao.css'

const assets = {
  logo: '/huibao/logo.png',
  banner: '/huibao/about-banner.jpg',
  iso: '/huibao/iso-9001.jpg',
}

const content = {
  en: {
    back: 'Back',
    banner: 'PRECISION MACHINING / PRODUCT DESIGN / TOOLING / 3D PRINTING / REVERSE ENGINEERING',
    stamp: 'Huibao Precision Board',
    title: 'Design, proofing, and precision machining arranged like one industrial briefing system.',
    lead:
      'Huibao Enterprise Co., Ltd. combines design and model-making experience with high-precision industrial development, proofing, small-batch production, and inspection-ready execution.',
    primary: 'View Services',
    secondary: 'Contact Huibao',
    introLabel: 'About Huibao',
    introTitle: 'A Huibao page should feel like a manufacturing wall, not a soft marketing template.',
    introBody: [
      'The live Huibao site uses hard contrast, blunt labels, and direct capability statements. The point is not decoration. The point is to make industrial trust signals legible fast.',
      'This version keeps the orange, black, and white system, but rebuilds the layout into a more stable editorial board: a strong hero, a service wall, a certification frame, and a clear contact deck.',
    ],
    metrics: [
      ['Foundation', '1988'],
      ['Hotline', '02-2904-2700'],
      ['Quality', 'ISO 9001'],
      ['Core Machine', 'DMG 5 axis'],
    ],
    servicesLabel: 'Service',
    servicesTitle: 'Six capabilities, treated as one connected execution chain.',
    services: [
      ['Precision Metal Machining', 'High-accuracy CNC machining from 3-axis to 5-axis for industrial parts, fixtures, and pre-production programs.'],
      ['Product Design', 'Industrial design and mechanical development aligned with manufacturable execution.'],
      ['Tooling Development', 'Rapid and production tooling support for stable downstream output.'],
      ['Sample Models', 'Prototype and sample-model work for early validation stages.'],
      ['3D Printing', 'Fast physical proofing for appearance, fit, and functional review.'],
      ['Reverse Engineering', 'Support for existing parts, assemblies, and redesign programs that need reconstruction from the field.'],
    ],
    certLabel: 'Certification',
    certTitle: 'Certification stays visible because it is part of the buying argument.',
    certBody:
      'For precision machining and small-batch work, ISO 9001 is not side information. It signals measurement discipline, process consistency, and execution reliability.',
    certPoints: ['Measurement discipline', 'Process consistency', 'Reliable delivery signal'],
    techLabel: 'Technology',
    techTitle: 'Equipment and inspection systems are the proof layer.',
    techList: ['DMG 5 axis', 'YCM 3 axis', 'COORD3 CMM', 'Micro.Vu 2.5D', 'Renishaw in-machine probing', 'Erowa gauge'],
    contactLabel: 'Contact',
    contactTitle: 'For inquiries, quotations, and technical discussion, enter directly.',
    contactBody:
      'Huibao’s own site pushes phone and contact prompts to the front. This page keeps that directness and gives the contact block the same visual weight as the service sections.',
    contacts: [
      ['Address', 'No. 9, Lixing Ln., Zhongzheng Rd., Xinzhuang Dist., New Taipei City 242, Taiwan'],
      ['Phone', '02-2904-2700'],
      ['Fax', '02-2901-0157'],
      ['Email', 'sales@huibao.com.tw'],
      ['LINE', '@839cefbe'],
    ],
    language: 'EN',
  },
  cn: {
    back: '返回',
    banner: '金屬精密加工 / 產品設計 / 模具開發 / 3D列印 / 逆向工程',
    stamp: 'Huibao Precision Board',
    title: '把設計、打樣與精密加工排成一套更像工業簡報牆的系統。',
    lead:
      '慧堡企業股份有限公司結合多年設計與模型製作經驗，提供高精密工業產品研發設計、打樣、小批量生產與量測檢驗支援。',
    primary: '查看服務',
    secondary: '聯絡慧堡',
    introLabel: '關於慧堡',
    introTitle: 'Huibao 的頁面應該像製造現場的 briefing wall，而不是柔軟的行銷模板。',
    introBody: [
      '慧堡原站最有力量的是對比、標籤與直接陳述能力的方式，不是在做裝飾，而是在讓工業信任訊號更快被看懂。',
      '這一版保留橘、黑、白系統，但把版面重組成更穩定的工業展板：強主視覺、服務牆、認證區與清楚的聯絡資訊塊。',
    ],
    metrics: [
      ['Foundation', '1988'],
      ['Hotline', '02-2904-2700'],
      ['Quality', 'ISO 9001'],
      ['Core Machine', 'DMG 5 axis'],
    ],
    servicesLabel: 'Service',
    servicesTitle: '六個能力不再分散，而是被當成一條連續的執行鏈。',
    services: [
      ['金屬精密加工', '高精度 CNC / 3 至 5 軸加工，對應工業件、治具與量產品前導。'],
      ['產品設計', '工業外觀、結構與可製造性整合，讓概念更快落地。'],
      ['模具開發', '快速模與量產模開發，支援後續穩定生產。'],
      ['樣品模型', '設計驗證前段的模型與樣品製作。'],
      ['3D列印', '快速原型與外觀 / 功能驗證的即時工具。'],
      ['逆向工程', '針對既有零件、機構與改版需求提供反向建構支援。'],
    ],
    certLabel: 'Certification',
    certTitle: '品質認證放在顯眼位置，因為它本來就是採購論點的一部分。',
    certBody:
      '對精密加工與小批量生產的買家來說，ISO 9001 不是附註，而是量測紀律、流程穩定性與執行可靠度的訊號。',
    certPoints: ['量測紀律', '流程穩定性', '交付可靠度訊號'],
    techLabel: 'Technology',
    techTitle: '設備與量測系統就是證據層。',
    techList: ['DMG 5 axis', 'YCM 3 axis', 'COORD3 CMM', 'Micro.Vu 2.5D', 'Renishaw 機上量測', 'Erowa gauge'],
    contactLabel: 'Contact',
    contactTitle: '合作需求、詢問報價、專業意見，直接進場。',
    contactBody:
      'Huibao 原站把電話與聯絡提示推到前景，這一版也延續這個直給做法，讓 contact block 有和服務區一樣重的存在感。',
    contacts: [
      ['地址', '242 新北市新莊區中正路力行巷9號'],
      ['電話', '02-2904-2700'],
      ['傳真', '02-2901-0157'],
      ['Email', 'sales@huibao.com.tw'],
      ['LINE', '@839cefbe'],
    ],
    language: '中文',
  },
}

export default function HuibaoPage() {
  const navigate = useNavigate()
  const [language, setLanguage] = useState('en')
  const t = content[language]

  return (
    <div className="huibao-page">
      <div className="huibao-noise" />
      <div className="huibao-shell">
        <header className="huibao-header">
          <button type="button" className="huibao-back" onClick={() => navigate('/')}>
            <ChevronLeft size={16} />
            {t.back}
          </button>
          <a href="https://www.huibao.com.tw" className="huibao-logo" target="_blank" rel="noreferrer">
            <img src={assets.logo} alt="Huibao logo" />
          </a>
          <div className="huibao-lang">
            <Globe2 size={15} />
            <button type="button" className={language === 'en' ? 'is-active' : ''} onClick={() => setLanguage('en')}>
              EN
            </button>
            <button type="button" className={language === 'cn' ? 'is-active' : ''} onClick={() => setLanguage('cn')}>
              中文
            </button>
          </div>
        </header>

        <div className="huibao-banner-line">
          <span>{t.banner}</span>
        </div>

        <main className="huibao-main">
          <section className="huibao-hero">
            <div className="huibao-hero-copy">
              <p className="huibao-stamp">{t.stamp}</p>
              <h1>{t.title}</h1>
              <p className="huibao-lead">{t.lead}</p>
              <div className="huibao-actions">
                <a href="#services" className="huibao-button huibao-button-dark">
                  {t.primary}
                  <ArrowRight size={16} />
                </a>
                <a href="#contact" className="huibao-button huibao-button-accent">
                  {t.secondary}
                </a>
              </div>
              <div className="huibao-hero-meta">
                <span>1988</span>
                <span>ISO 9001</span>
                <span>DMG 5 axis</span>
              </div>
            </div>
            <div className="huibao-hero-visual">
              <div className="huibao-hero-photo">
                <img src={assets.banner} alt="Huibao manufacturing scene" />
              </div>
              <div className="huibao-hero-chip huibao-hero-chip-top">
                <span>QUALITY</span>
                <strong>ISO 9001</strong>
              </div>
              <div className="huibao-hero-chip huibao-hero-chip-bottom">
                <span>PRECISION</span>
                <strong>HUIBAO</strong>
              </div>
            </div>
          </section>

          <section className="huibao-intro">
            <div className="huibao-intro-copy">
              <div className="huibao-section-head">
                <p>{t.introLabel}</p>
                <h2>{t.introTitle}</h2>
              </div>
              <div className="huibao-intro-body">
                {t.introBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="huibao-metrics">
              {t.metrics.map(([label, value]) => (
                <article key={label} className="huibao-metric-card">
                  <span>{label}</span>
                  <strong>{value}</strong>
                </article>
              ))}
            </div>
          </section>

          <section id="services" className="huibao-services">
            <div className="huibao-services-head">
              <p>{t.servicesLabel}</p>
              <h2>{t.servicesTitle}</h2>
            </div>
            <div className="huibao-service-grid">
              {t.services.map(([title, body], index) => (
                <article key={title} className="huibao-service-card">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="huibao-proof">
            <article className="huibao-proof-cert">
              <div className="huibao-proof-media">
                <img src={assets.iso} alt="Huibao ISO 9001 certificate" />
              </div>
              <div className="huibao-proof-copy">
                <p>{t.certLabel}</p>
                <h2>{t.certTitle}</h2>
                <p>{t.certBody}</p>
                <div className="huibao-cert-points">
                  {t.certPoints.map((point) => (
                    <span key={point}>{point}</span>
                  ))}
                </div>
              </div>
            </article>

            <article className="huibao-proof-tech">
              <div className="huibao-section-head">
                <p>{t.techLabel}</p>
                <h2>{t.techTitle}</h2>
              </div>
              <div className="huibao-tech-list">
                {t.techList.map((item) => (
                  <div key={item} className="huibao-tech-row">
                    <ScanSearch size={16} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <section id="contact" className="huibao-contact">
            <div className="huibao-contact-copy">
              <p>{t.contactLabel}</p>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactBody}</p>
            </div>
            <div className="huibao-contact-stack">
              {t.contacts.map(([label, value]) => (
                <article key={label} className="huibao-contact-card">
                  <span>{label}</span>
                  <p>{value}</p>
                </article>
              ))}
              <a className="huibao-contact-cta" href="tel:0229042700">
                <Phone size={18} />
                <div>
                  <span>CALL NOW</span>
                  <strong>02-2904-2700</strong>
                </div>
              </a>
            </div>
          </section>
        </main>

        <footer className="huibao-footer">
          <div className="huibao-footer-brand">
            <img src={assets.logo} alt="Huibao logo" />
            <p>Huibao rebuilt as a cleaner industrial board with a custom layout, not a recolored generic landing page.</p>
          </div>
          <span>
            <ShieldCheck size={14} />
            {t.language}
          </span>
        </footer>
      </div>
    </div>
  )
}
