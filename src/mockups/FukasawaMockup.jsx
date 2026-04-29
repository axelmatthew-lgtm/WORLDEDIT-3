import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './ujen.css'
import './huibao.css'

const projects = [
  { id: 'kanghe', title: 'Kanghe', year: '2024', cat: 'Landing Page', logo: '/logos/kanghe-logo.svg', logoBg: '#ffffff', logoBorder: '1px solid #e0e0e0' },
  { id: 'euroaire', title: 'Euroaire', year: '2024', cat: 'Landing Page', logo: '/logos/euroaire-logo.png', logoBg: '#111111', logoFilter: 'brightness(0) invert(1)' },
  { id: 'goldenroot', title: 'Goldenroot', year: '2024', cat: 'Landing Page', logo: '/logos/panrico-logo.png', logoBg: '#0a0800' },
  { id: 'matatakitoyo', title: 'Matatakitoyo', year: '2024', cat: 'Landing Page', logo: '/logos/matatakitoyo-logo.png', logoBg: '#8a0014' },
  { id: '3m', title: '3M', year: '2024', cat: 'Landing Page', logo: '/logos/3m-logo.svg', logoBg: '#e8001b' },
  { id: 'aikwang', title: 'AI-KWANG TECH CO.', year: '2024', cat: 'Landing Page', logo: '/logos/aikwang-logo.svg', logoBg: '#0d0d0d', logoStyle: { width: '60%', height: 'auto' } },
  { id: 'gemterminal', title: 'GEM TERMINAL INDUSTRY CO', year: '2024', cat: 'Landing Page', logo: '/logos/gem-terminal-logo-color.png', logoBg: '#ffffff', logoBorder: '1px solid #e0e0e0', logoStyle: { width: '55%', height: 'auto' } },
  { id: 'chainsafely', title: 'Chain-Safely', year: '2025', cat: 'Landing Page', logo: '/logos/chainsafely-logo.svg', logoBg: '#0c0c0c', logoFilter: 'brightness(0) invert(1)', logoStyle: { width: '60%', height: 'auto' } },
  { id: 'ujen', title: 'UJEN', year: '2026', cat: 'Landing Page', logo: '/ujen/logo.png', logoBg: '#151515', logoStyle: { width: '44%', height: 'auto' }, logoFilter: 'brightness(0) invert(1)' },
  { id: 'huibao', title: 'Huibao Enterprise', year: '2026', cat: 'Landing Page', logo: '/huibao/logo.png', logoBg: '#151515', logoStyle: { width: '44%', height: 'auto' }, logoFilter: 'brightness(0) invert(1)' },
]

const navLinks = ['All Projects', 'Landing Page', 'Product', 'Exhibition', 'Graphic', 'Editorial']

export default function FukasawaMockup() {
  const [hoveredId, setHoveredId] = useState(null)
  const [activeNav, setActiveNav] = useState('All Projects')
  const [lang, setLang] = useState('English')
  const navigate = useNavigate()

  return (
    <div style={{
      minHeight: '100vh',
      background: '#fff',
      fontFamily: '-apple-system, "SF Pro Text", "SF Pro Display", BlinkMacSystemFont, sans-serif',
      fontWeight: 200,
      fontSize: 14,
      letterSpacing: '0.04em',
      color: '#888',
      lineHeight: 1,
      position: 'relative',
      overflowX: 'hidden',
    }}>
      {/* Logo — sticky top-left */}
      <div style={{
        position: 'fixed',
        top: 66,
        left: 79,
        zIndex: 1000,
      }}>
        <img src="/logo.png" alt="Worldedit Design" style={{ height: 80, width: 'auto', objectFit: 'contain', display: 'block' }} />
      </div>

      {/* Language switcher — sticky top-right */}
      <div style={{
        position: 'fixed',
        right: 73,
        top: 78,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        gap: 0,
      }}>
        {['English', 'Chinese'].map((l, i) => (
          <span key={l} style={{ display: 'flex', alignItems: 'center' }}>
            {i > 0 && (
              <span style={{
                display: 'inline-block',
                width: 1,
                height: 14,
                background: '#999',
                margin: '0 7px',
                verticalAlign: 'middle',
                opacity: 0.5,
              }} />
            )}
            <a
              href="#"
              onClick={e => { e.preventDefault(); setLang(l) }}
              style={{
                color: '#000',
                textDecoration: 'none',
                fontSize: 14,
                opacity: lang === l ? 1 : 0.4,
                letterSpacing: '0.04em',
              }}
            >{l}</a>
          </span>
        ))}
      </div>

      {/* Fixed left sidebar nav */}
      <div style={{
        position: 'fixed',
        top: 288,
        left: 71,
        width: 230,
        zIndex: 9999,
      }}>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          <li style={{ marginBottom: 30 }}>
            <a href="#" style={{
              display: 'inline-block', padding: '4px 9px',
              color: '#000', textDecoration: 'none',
              lineHeight: '150%',
              fontWeight: 400,
              fontSize: 18,
              letterSpacing: '0.02em',
            }}>Projects</a>
          </li>
          {['About', 'Publications', 'News', 'Contact'].map(link => (
            <li key={link} style={{ padding: '4px 9px' }}>
              <a href="#" style={{
                color: '#888', textDecoration: 'none',
                lineHeight: '150%', display: 'inline-block',
                fontSize: 18,
                letterSpacing: '0.02em',
              }}
              onMouseEnter={e => e.target.style.color = '#000'}
              onMouseLeave={e => e.target.style.color = '#888'}
              >{link}</a>
            </li>
          ))}
        </ul>

        {/* Category filter */}
        <ul style={{ listStyle: 'none', padding: 0, margin: '40px 0 0', display: 'flex', flexDirection: 'column' }}>
          {navLinks.map(link => (
            <li key={link} style={{ padding: '4px 9px' }}>
              <a
                href="#"
                onClick={e => { e.preventDefault(); setActiveNav(link) }}
                style={{
                  color: activeNav === link ? '#000' : '#888',
                  textDecoration: 'none',
                  lineHeight: '150%',
                  display: 'inline-block',
                  fontSize: 18,
                  letterSpacing: '0.02em',
                }}
              >{link}</a>
            </li>
          ))}
        </ul>

        {/* Search */}
        <div style={{
          marginTop: 38,
          border: '1px solid #ccc',
          borderRadius: 10,
          width: 153,
          height: 30,
          display: 'flex',
          alignItems: 'center',
        }}>
          <input
            placeholder="Search"
            style={{
              border: 0,
              background: 'transparent',
              fontFamily: '-apple-system, "SF Pro Text", "SF Pro Display", BlinkMacSystemFont, sans-serif',
              fontWeight: 200,
              fontSize: 14,
              letterSpacing: '0.04em',
              color: '#000',
              padding: '0 12px',
              width: '100%',
              outline: 'none',
            }}
          />
        </div>
      </div>

      {/* Main content — exact real site values: padding 300px 0 0 360px */}
      <div style={{
        padding: '300px 0 0 360px',
        minHeight: 400,
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          columnGap: 40,
          rowGap: 60,
          paddingRight: 80,
        }}>
          {projects
            .filter(p => activeNav === 'All Projects' || p.cat.includes(activeNav))
            .map(proj => {
              const isUjen = proj.id === 'ujen'
              const isHuibao = proj.id === 'huibao'

              return (
                <div
                  key={proj.id}
                  onMouseEnter={() => setHoveredId(proj.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => navigate(`/project/${proj.id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Image tile */}
                  <div style={{
                    width: '100%',
                    aspectRatio: '4 / 5',
                    background: isUjen
                      ? 'radial-gradient(circle at 22% 20%, rgba(43,134,75,0.3), transparent 45%), radial-gradient(circle at 78% 82%, rgba(188,229,152,0.1), transparent 40%), linear-gradient(145deg, #050505 0%, #0f1310 45%, #141a17 100%)'
                      : isHuibao
                        ? '#080808'
                        : proj.logoBg,
                    border: proj.logoBorder || 'none',
                    position: 'relative',
                    display: 'block',
                    overflow: 'hidden',
                  }}>
                    {isUjen ? (
                      <>
                        {/* Grid texture */}
                        <div style={{
                          position: 'absolute',
                          inset: 0,
                          backgroundImage: 'linear-gradient(rgba(255,255,255,0.028) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)',
                          backgroundSize: '24px 24px',
                          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6), transparent 90%)',
                          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6), transparent 90%)',
                          pointerEvents: 'none',
                          zIndex: 0,
                        }} />

                        {/* Green radial glow — brightens on hover */}
                        <div style={{
                          position: 'absolute',
                          top: '-20%',
                          left: '-10%',
                          width: '70%',
                          height: '70%',
                          background: 'radial-gradient(circle, rgba(43,134,75,0.35), transparent 65%)',
                          pointerEvents: 'none',
                          zIndex: 0,
                          transition: 'opacity 0.4s ease',
                          opacity: hoveredId === proj.id ? 1 : 0.6,
                        }} />

                        {/* Green accent top bar */}
                        <div style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '55%',
                          height: 3,
                          background: 'linear-gradient(90deg, #bce598, #2b864b)',
                          zIndex: 2,
                        }} />

                        {/* Hover photo — fades in full bleed */}
                        <div style={{
                          position: 'absolute',
                          inset: 0,
                          zIndex: 1,
                          opacity: hoveredId === proj.id ? 1 : 0,
                          transition: 'opacity 0.5s ease',
                        }}>
                          <img
                            src="/ujen/slider-03.jpg"
                            alt="UJEN products"
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              display: 'block',
                            }}
                          />
                          {/* Gradient overlay to keep logo legible */}
                          <div style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(to bottom, rgba(5,5,5,0.72) 0%, rgba(5,5,5,0.3) 50%, rgba(5,5,5,0.55) 100%)',
                          }} />
                        </div>

                        {/* Center content — shifts up on hover */}
                        <div style={{
                          position: 'absolute',
                          inset: 0,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '32px 20px 52px',
                          zIndex: 2,
                          transition: 'transform 0.35s ease',
                          transform: hoveredId === proj.id ? 'translateY(-10px)' : 'translateY(0)',
                        }}>
                          <img
                            src={proj.logo}
                            alt={proj.title}
                            style={{
                              width: '52%',
                              height: 'auto',
                              objectFit: 'contain',
                              display: 'block',
                              filter: 'brightness(0) invert(1)',
                              marginBottom: 14,
                              transition: 'transform 0.35s ease',
                              transform: hoveredId === proj.id ? 'scale(1.06)' : 'scale(1)',
                            }}
                          />
                          <p style={{
                            margin: '0 0 16px',
                            color: 'rgba(188,229,152,0.85)',
                            fontSize: 10,
                            letterSpacing: '0.05em',
                            textAlign: 'center',
                            fontWeight: 500,
                            textTransform: 'uppercase',
                            lineHeight: 1.6,
                            maxWidth: '80%',
                          }}>
                            Taiwan fastening components for industrial products
                          </p>
                          {/* Micro-chips — fade out on hover */}
                          <div style={{
                            display: 'flex',
                            gap: 6,
                            flexWrap: 'wrap',
                            justifyContent: 'center',
                            opacity: hoveredId === proj.id ? 0 : 1,
                            transition: 'opacity 0.2s ease',
                          }}>
                            {['ISO 9001', '1994', 'Taiwan'].map(chip => (
                              <span key={chip} style={{
                                border: '1px solid rgba(188,229,152,0.18)',
                                background: 'rgba(255,255,255,0.03)',
                                padding: '5px 9px',
                                fontSize: 9,
                                letterSpacing: '0.06em',
                                color: 'rgba(229,244,236,0.7)',
                                textTransform: 'uppercase',
                              }}>{chip}</span>
                            ))}
                          </div>
                        </div>

                        {/* Bottom ticker — slides up on hover */}
                        <div style={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          right: 0,
                          height: hoveredId === proj.id ? 36 : 0,
                          overflow: 'hidden',
                          borderTop: '1px solid rgba(188,229,152,0.22)',
                          background: 'linear-gradient(90deg, rgba(43,134,75,0.28), rgba(43,134,75,0.08))',
                          transition: 'height 0.3s ease',
                          zIndex: 3,
                          display: 'flex',
                          alignItems: 'center',
                        }}>
                          <div className="ujen-card-ticker-inner">
                            {['KNOB FASTENERS', 'SPRING PULL PINS', 'HANDLES', 'CONTROL KNOBS', 'TAIWAN MFG', 'ISO 9001'].flatMap((s, i) => [
                              <span key={`a${i}`}>{s}</span>,
                              <span key={`d${i}`} style={{ opacity: 0.4 }}>/</span>,
                            ])}
                            {['KNOB FASTENERS', 'SPRING PULL PINS', 'HANDLES', 'CONTROL KNOBS', 'TAIWAN MFG', 'ISO 9001'].flatMap((s, i) => [
                              <span key={`b${i}`}>{s}</span>,
                              <span key={`e${i}`} style={{ opacity: 0.4 }}>/</span>,
                            ])}
                          </div>
                        </div>
                      </>
                    ) : isHuibao ? (
                      <>
                        {/* Always-on photo — low opacity as dark texture */}
                        <div style={{
                          position: 'absolute',
                          inset: 0,
                          zIndex: 0,
                        }}>
                          <img
                            src="/huibao/about-banner.jpg"
                            alt=""
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              display: 'block',
                              transition: 'opacity 0.55s ease',
                              opacity: hoveredId === proj.id ? 0.72 : 0.14,
                            }}
                          />
                          {/* Dark wash — lifts on hover */}
                          <div style={{
                            position: 'absolute',
                            inset: 0,
                            background: hoveredId === proj.id
                              ? 'linear-gradient(to bottom, rgba(8,8,8,0.55) 0%, rgba(8,8,8,0.2) 55%, rgba(8,8,8,0.65) 100%)'
                              : 'rgba(8,8,8,0.88)',
                            transition: 'background 0.55s ease',
                          }} />
                        </div>

                        {/* Scan line — mounts only on hover so animation plays once */}
                        {hoveredId === proj.id && (
                          <div className="huibao-scan-line" style={{ zIndex: 5 }} />
                        )}

                        {/* Inset machine-panel frame */}
                        <div style={{
                          position: 'absolute',
                          inset: 11,
                          border: '1px solid rgba(245,157,24,0.28)',
                          pointerEvents: 'none',
                          zIndex: 2,
                          transition: 'border-color 0.35s',
                          borderColor: hoveredId === proj.id ? 'rgba(245,157,24,0.55)' : 'rgba(245,157,24,0.28)',
                        }} />

                        {/* Corner registration marks */}
                        {[
                          { top: 7, left: 7 },
                          { top: 7, right: 7 },
                          { bottom: 7, left: 7 },
                          { bottom: 7, right: 7 },
                        ].map((pos, i) => {
                          const isRight = 'right' in pos
                          const isBottom = 'bottom' in pos
                          return (
                            <div key={i} style={{ position: 'absolute', width: 14, height: 14, zIndex: 3, ...pos }}>
                              <div style={{
                                position: 'absolute',
                                top: isBottom ? 'auto' : 0,
                                bottom: isBottom ? 0 : 'auto',
                                left: isRight ? 'auto' : 0,
                                right: isRight ? 0 : 'auto',
                                width: 10, height: 1,
                                background: '#f59d18',
                                opacity: hoveredId === proj.id ? 0.9 : 0.45,
                                transition: 'opacity 0.35s',
                              }} />
                              <div style={{
                                position: 'absolute',
                                top: isBottom ? 'auto' : 0,
                                bottom: isBottom ? 0 : 'auto',
                                left: isRight ? 'auto' : 0,
                                right: isRight ? 0 : 'auto',
                                width: 1, height: 10,
                                background: '#f59d18',
                                opacity: hoveredId === proj.id ? 0.9 : 0.45,
                                transition: 'opacity 0.35s',
                              }} />
                            </div>
                          )
                        })}

                        {/* Center content */}
                        <div style={{
                          position: 'absolute',
                          inset: 0,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 20,
                          zIndex: 4,
                        }}>
                          {/* Logo */}
                          <img
                            src={proj.logo}
                            alt={proj.title}
                            style={{
                              width: '40%',
                              height: 'auto',
                              objectFit: 'contain',
                              display: 'block',
                              filter: 'brightness(0) invert(1)',
                              opacity: hoveredId === proj.id ? 0.95 : 0.82,
                              transition: 'opacity 0.35s',
                            }}
                          />

                          {/* Monospace data readout */}
                          <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 7,
                            opacity: hoveredId === proj.id ? 0 : 1,
                            transition: 'opacity 0.2s ease',
                          }}>
                            {[['ISO', '9001'], ['EST', '1988'], ['CNC', '5-AXIS']].map(([key, val]) => (
                              <div key={key} style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 7,
                                fontFamily: '"Courier New", Courier, monospace',
                              }}>
                                <span style={{ fontSize: 9, letterSpacing: '0.14em', color: 'rgba(245,157,24,0.48)', textTransform: 'uppercase' }}>{key}</span>
                                <div style={{ flex: 1, height: 1, background: 'rgba(245,157,24,0.18)', minWidth: 28 }} />
                                <span style={{ fontSize: 9, letterSpacing: '0.1em', color: '#f59d18', fontWeight: 700 }}>{val}</span>
                                <div style={{ width: 4, height: 4, background: '#f59d18', opacity: 0.7 }} />
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* "Enter" label on hover */}
                        <div style={{
                          position: 'absolute',
                          bottom: 26,
                          left: 0,
                          right: 0,
                          textAlign: 'center',
                          zIndex: 4,
                          opacity: hoveredId === proj.id ? 1 : 0,
                          transition: 'opacity 0.3s ease 0.15s',
                          fontFamily: '"Courier New", Courier, monospace',
                          fontSize: 9,
                          letterSpacing: '0.22em',
                          color: '#f59d18',
                          textTransform: 'uppercase',
                        }}>
                          VIEW PROJECT →
                        </div>
                      </>
                    ) : (
                      <>
                        <div style={{
                          position: 'absolute',
                          inset: 0,
                        }}>
                          {proj.logo
                            ? <img src={proj.logo} alt={proj.title} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '50%', height: 'auto', objectFit: 'contain', display: 'block', filter: proj.logoFilter || 'none', ...proj.logoStyle }} />
                            : proj.logoText
                              ? <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', ...proj.logoTextStyle }}>{proj.logoText}</span>
                              : <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '35%', height: '35%', background: '#e8e8e8', borderRadius: '1px' }} />
                          }
                        </div>
                        {/* Hover dim */}
                        {hoveredId === proj.id && (
                          <div style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'rgba(255,255,255,0.15)',
                          }} />
                        )}
                      </>
                    )}
                  </div>

                  {/* Title */}
                  <p style={{
                    marginTop: 17,
                    lineHeight: '1.5em',
                    fontSize: 14,
                  }}>
                    <a href="#" style={{
                      color: hoveredId === proj.id ? '#000' : '#aaa',
                      textDecoration: 'none',
                      transition: 'color 0.15s',
                      letterSpacing: '0.04em',
                    }}>
                      {proj.title}
                    </a>
                  </p>
                </div>
              )
            })}
        </div>

        {/* Footer */}
        <footer style={{
          fontSize: 12,
          padding: '155px 80px 80px 0',
          color: '#888',
        }}>
          © Worldedit Design
        </footer>
      </div>
    </div>
  )
}
