import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Download,
  MapPin,
  ScanLine,
} from 'lucide-react'
import { media, person, positions } from '../data/portfolio'
export default function Hero({ onProfile }: { onProfile: () => void }) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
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
                data-optic
                data-ripple
              >
                <Download size={15} /> Download Résumé
              </a>
              <a href="#contact" className="text-link">
                Connect With Me <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <div className="model-stage" data-optic>
            <div className="model-orbits" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className="model-cross cross-a" aria-hidden="true">
              +
            </div>
            <div className="model-cross cross-b" aria-hidden="true">
              +
            </div>
            <div className="model-caption">
              <ScanLine size={13} />
              Fig. 01 <i />
              Molecular model
            </div>
            <div className="model-shadow" aria-hidden="true" />
            <img
              className="molecule"
              src={media('molecule.webp')}
              srcSet={
                media('molecule-small.webp') +
                ' 600w, ' +
                media('molecule-medium.webp') +
                ' 800w, ' +
                media('molecule.webp') +
                ' 1100w'
              }
              sizes="(max-width: 720px) 90vw, 47vw"
              width="1100"
              height="920"
              alt="Glass and titanium ball-and-stick molecular illustration"
              fetchPriority="high"
            />
            <button
              className="identity-glass"
              onClick={onProfile}
              data-optic
              aria-label={
                person.name + ' ' + positions[0].title + ' — View profile'
              }
            >
              <img
                src={media('portrait-avatar.webp')}
                width="46"
                height="46"
                alt="Portrait of Sajith Arumughan"
              />
              <span>
                <strong>{person.name}</strong>
                <small>
                  <i />
                  {positions[0].title}
                </small>
              </span>
              <ArrowUpRight size={15} />
            </button>
            <span className="figure-axis" aria-hidden="true">
              x ─┼─ y
            </span>
          </div>
        </div>
        <div className="hero-foot">
          <span>
            <MapPin size={14} />
            {person.location}
          </span>
          <a href="#about">
            <span className="scroll-icon">
              <ArrowDown size={11} />
            </span>
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  )
}
