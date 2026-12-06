import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Download,
  MapPin,
  Pause,
  Play,
  Mail,
  Linkedin,
  Github,
  GraduationCap,
  FlaskConical,
} from 'lucide-react'
import { education, media, person, positions } from '../data/portfolio'
import { LiquidBackdrop } from './LiquidBackdrop'

function GlassDeck({ onProfile }: { onProfile: () => void }) {
  const [field, ...role] = positions[0].title.split(' ')
  const degree =
    education.find((e) => e.overviewInstitution)?.title || 'Academic timeline'
  const shortcuts = [
    { label: 'Email Sajith', href: 'mailto:' + person.email, Icon: Mail },
    { label: 'Open LinkedIn profile', href: person.linkedin, Icon: Linkedin },
    { label: 'Open GitHub profile', href: person.github, Icon: Github },
    {
      label: 'Download résumé PDF',
      href: media(person.resume),
      Icon: Download,
      download: true,
    },
  ]
  return (
    <div className="glass-stage">
      <div
        className="glass-deck"
        role="group"
        aria-label="Professional profile and quick links"
      >
        <button
          className="glass-tile tile-role"
          onClick={onProfile}
          data-glass-lens
          data-optic
          aria-label={
            'Current role ' +
            positions[0].title +
            ' View profile — ' +
            person.name
          }
        >
          <span className="tile-label">Current role</span>
          <span className="tile-value">{field}</span>
          <span className="tile-detail">{role.join(' ')}</span>
          <span className="tile-foot">
            <img
              src={media('portrait-avatar.webp')}
              width="28"
              height="28"
              alt=""
            />
            <span>View profile</span>
            <ArrowUpRight size={13} />
          </span>
        </button>
        <a
          className="glass-tile tile-degree"
          href="#education"
          data-glass-lens
          data-optic
          aria-label={degree + ' — View education'}
        >
          <span className="tile-label">Education</span>
          <span className="tile-value">{degree.split(' ')[0]}</span>
          <span className="tile-detail">
            {degree.split(' ').slice(1).join(' ')}
          </span>
          <span className="tile-foot">
            <GraduationCap size={19} />
            <ArrowUpRight size={13} />
          </span>
        </a>
        <a
          className="glass-tile tile-lab"
          href="#expertise"
          data-glass-lens
          data-optic
        >
          <span className="tile-label">At the bench</span>
          <span className="tile-value">HPLC &amp; GC</span>
          <span className="tile-detail">Instrumentation</span>
          <span className="tile-foot">
            <FlaskConical size={16} />
            <span>Lab galleries</span>
            <ArrowUpRight size={13} />
          </span>
        </a>
        {shortcuts.map(({ label, href, Icon, download }) => (
          <a
            key={label}
            className="glass-tile tile-icon"
            data-glass-lens
            data-optic
            href={href}
            download={download || undefined}
            target={href.startsWith('https:') ? '_blank' : undefined}
            rel={href.startsWith('https:') ? 'noreferrer' : undefined}
            aria-label={label}
            title={label}
          >
            <Icon aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  )
}
export default function Hero({ onProfile }: { onProfile: () => void }) {
  const [paused, setPaused] = useState(false)
  return (
    <section
      className="hero"
      id="home"
      aria-labelledby="hero-title"
      data-paused={paused}
    >
      <LiquidBackdrop />
      <div className="wrap">
        <div className="hero-body">
          <div className="hero-copy">
            <p className="kicker name-kicker">
              <i />
              {person.name}
            </p>
            <h1 id="hero-title">
              Where Science
              <br />
              <em>Meets Quality.</em>
            </h1>
            <p className="disciplines">
              {person.disciplines.map((v) => (
                <span key={v}>{v}</span>
              ))}
            </p>
            <p className="hero-summary">{person.summary}</p>
            <div className="hero-actions">
              <a
                href="#research"
                className="button primary"
                data-optic
                data-ripple
              >
                Explore My Work <ArrowRight size={16} />
              </a>
              <a
                href={media(person.resume)}
                download
                className="button secondary"
                data-glass-lens
                data-optic
                data-ripple
              >
                <Download size={15} />
                Download Résumé
              </a>
              <a href="#contact" className="text-link">
                Connect With Me <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <GlassDeck onProfile={onProfile} />
        </div>
        <div className="hero-foot">
          <span>
            <MapPin size={14} />
            {person.location}
          </span>
          <div className="hero-tools">
            <button
              className="motion-control"
              onClick={() => setPaused((v) => !v)}
              aria-label={
                paused ? 'Play background motion' : 'Pause background motion'
              }
              title={
                paused ? 'Play background motion' : 'Pause background motion'
              }
            >
              {paused ? <Play size={13} /> : <Pause size={13} />}
            </button>
            <a href="#about">
              <span className="scroll-icon">
                <ArrowDown size={11} />
              </span>
              Scroll to explore
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
