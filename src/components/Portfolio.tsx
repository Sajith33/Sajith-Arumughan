import { useState, useRef, useEffect, useId, type ReactNode } from 'react'
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Github,
  GraduationCap,
  Images,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sprout,
} from 'lucide-react'
import {
  articles,
  base,
  displayMonth,
  education,
  experienceDuration,
  growth,
  instruments,
  media,
  person,
  positions,
  projects,
  skills,
} from '../data/portfolio'
import { SectionHeading, Dialog } from './Chrome'
import Hero from './Hero'
function Overview() {
  const degree = education.find((e) => e.overviewInstitution),
    learning = education.find((e) => e.overviewNote)
  const [duration, setDuration] = useState('')
  useEffect(() => {
    const refresh = () => setDuration(experienceDuration())
    refresh()
    window.addEventListener('focus', refresh)
    return () => window.removeEventListener('focus', refresh)
  }, [])
  return (
    <section className="section overview wrap" id="about">
      <SectionHeading label="About me" title="Professional overview">
        <a className="text-link section-link" href="#experience">
          View experience <ArrowUpRight size={15} />
        </a>
      </SectionHeading>
      <div className="overview-grid" data-reveal>
        <a
          className="overview-card role-card"
          data-widget
          href="#experience"
          data-optic
        >
          <div className="card-overline">
            <BriefcaseBusiness size={17} />
            Current role
          </div>
          <div>
            <h3>{positions[0].title}</h3>
            <p>{positions[0].company}</p>
          </div>
          <span className="card-bottom">
            <span className="status-dot" />
            {duration
              ? duration + ' in quality'
              : 'Since ' + displayMonth(positions[0].start)}
            <ArrowUpRight size={16} />
          </span>
        </a>
        <a
          className="overview-card degree-card"
          data-widget
          href="#education"
          data-optic
        >
          <div className="card-overline">
            <GraduationCap size={19} />
            Education
          </div>
          <div>
            <h3>{degree?.title}</h3>
            <p>{degree?.overviewInstitution}</p>
          </div>
          <span className="card-bottom">
            {learning?.overviewNote || 'View academic timeline'}
            <ArrowUpRight size={16} />
          </span>
        </a>
        <a
          className="overview-card analysis-card"
          data-widget
          href="#expertise"
          data-optic
        >
          <div className="card-overline">
            <FlaskConical size={17} />
            Instrumentation
          </div>
          <div>
            <h3>HPLC &amp; GC</h3>
            <p>Analytical chemistry &amp; natural products</p>
          </div>
          <span className="card-bottom">
            Explore technical expertise
            <ArrowUpRight size={16} />
          </span>
          <svg
            className="chromatogram"
            viewBox="0 0 200 75"
            fill="none"
            aria-hidden="true"
          >
            <path d="M0 68 30 68 Q34 68 36 55Q38 46 40 64L43 68 55 68Q60 68 64 41T70 12Q74 9 77 54T86 68L108 68Q113 68 117 47T123 28Q126 28 130 56T138 68L154 68Q159 68 162 58T168 65L174 68H200" />
          </svg>
        </a>
      </div>
      <div className="about-note" data-widget>
        <p>{person.biography}</p>
        <span>
          <MapPin size={14} />
          {person.location}
        </span>
      </div>
    </section>
  )
}
function Disclosure({
  title,
  children,
  meta,
  kind,
}: {
  title: string
  children: ReactNode
  meta?: string
  kind?: string
}) {
  const [open, setOpen] = useState(false),
    panel = useId()
  return (
    <article
      data-widget
      data-optic
      className={'disclosure' + (open ? ' expanded' : '')}
    >
      <h3>
        <button
          aria-expanded={open}
          aria-controls={panel}
          onClick={() => setOpen(!open)}
        >
          <span>
            {kind && <small>{kind}</small>}
            <b>{title}</b>
            {meta && <small className="row-meta">{meta}</small>}
          </span>
          <span className="expand-icon">
            <ChevronDown size={17} />
          </span>
        </button>
      </h3>
      <div className="expand-body" id={panel} inert={!open} aria-hidden={!open}>
        <div>
          <div className="expand-inner">{children}</div>
        </div>
      </div>
    </article>
  )
}
function Career({ graduate }: { graduate: () => void }) {
  return (
    <>
      <section className="section band" id="experience">
        <div className="wrap editorial-grid">
          <div>
            <SectionHeading label="Experience" title="At the quality bench" />
            <p className="section-intro">
              Professional experience in natural products, analytical testing
              and quality assurance.
            </p>
          </div>
          <div className="timeline-list">
            {positions.map((p) => (
              <div key={p.start} className="timeline-entry">
                <div className="timeline-date">
                  <i />
                  {displayMonth(p.start)} —{' '}
                  {p.end ? displayMonth(p.end) : 'Present'}
                </div>
                <Disclosure title={p.title} meta={p.company}>
                  <p>{p.description}</p>
                  <ul className="responsibilities">
                    {p.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                  <a
                    className="text-link"
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Company website <ArrowUpRight size={14} />
                  </a>
                </Disclosure>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section wrap editorial-grid" id="education">
        <div>
          <SectionHeading
            label="Education & learning"
            title="Academic foundation"
          />
          <p className="section-intro">
            Postgraduate study and hands-on training in biotechnology and food
            safety.
          </p>
        </div>
        <div className="academic-list">
          {education.map((e) => (
            <Disclosure
              key={e.title}
              title={e.title}
              kind={e.date + '  /  ' + e.kind}
            >
              <p>{e.detail}</p>
              {e.photo && (
                <button className="text-link" onClick={graduate}>
                  <Images size={15} />
                  View graduation photograph
                </button>
              )}
            </Disclosure>
          ))}
        </div>
      </section>
    </>
  )
}
function Expertise({ view }: { view: (i: number) => void }) {
  const [category, setCategory] = useState(0),
    buttons = useRef<(HTMLButtonElement | null)[]>([])
  return (
    <section className="section band" id="expertise">
      <div className="wrap">
        <SectionHeading label="Expertise" title="Technical repertoire" />
        <div
          className="skill-tabs"
          data-widget
          role="tablist"
          aria-label="Technical expertise categories"
        >
          {skills.map((s, i) => (
            <button
              role="tab"
              id={'skill-tab-' + i}
              aria-controls="skill-panel"
              aria-selected={category === i}
              tabIndex={category === i ? 0 : -1}
              ref={(el) => {
                buttons.current[i] = el
              }}
              key={s.name}
              onClick={() => setCategory(i)}
              onKeyDown={(e) => {
                let n = i
                if (e.key === 'ArrowLeft')
                  n = (i + skills.length - 1) % skills.length
                else if (e.key === 'ArrowRight') n = (i + 1) % skills.length
                else if (e.key === 'Home') n = 0
                else if (e.key === 'End') n = skills.length - 1
                else return
                e.preventDefault()
                setCategory(n)
                buttons.current[n]?.focus()
              }}
            >
              {s.name}
            </button>
          ))}
        </div>
        <div
          role="tabpanel"
          id="skill-panel"
          aria-labelledby={'skill-tab-' + category}
          tabIndex={0}
          className="skill-panel"
          data-widget
        >
          <p>{skills[category].intro}</p>
          <div className="tags">
            {skills[category].items.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
        <div className="instrument-grid" data-reveal>
          {instruments.map((m, i) => (
            <button
              key={m.short}
              className="instrument-card"
              data-widget
              data-optic
              onClick={() => view(i)}
            >
              <img
                src={media(m.thumbnail)}
                width="480"
                height={i ? 695 : 636}
                loading="lazy"
                alt={m.images[0].caption}
              />
              <span>
                <small>Laboratory gallery</small>
                <strong>{m.short}</strong>
                <em>{m.title}</em>
              </span>
              <span className="circle-arrow">
                <ArrowUpRight size={17} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
function Research({ view }: { view: (i: number) => void }) {
  return (
    <section className="section wrap" id="research">
      <SectionHeading label="Research" title="Selected research" />
      <div className="research-grid" data-reveal>
        {projects.map((p, i) => (
          <article
            key={p.slug}
            className="research-card"
            data-widget
            data-optic
          >
            <div
              className={'research-art research-art-' + (i % 2)}
              aria-hidden="true"
            >
              <div className="art-mesh" />
              <img
                loading="lazy"
                src={media('molecule-small.webp')}
                width="600"
                height="502"
                alt=""
              />
              <span>{p.subject}</span>
            </div>
            <div className="research-content">
              <div className="research-meta">
                {p.year}
                <i />
                {p.field}
              </div>
              <h3>{p.title}</h3>
              <p>{p.objective}</p>
              <button className="text-link" onClick={() => view(i)}>
                Read project <ArrowRight size={15} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
function Growth() {
  const icons = [Layers3, ShieldCheck, Sprout]
  return (
    <section className="section growth-band" id="growth">
      <div className="wrap">
        <SectionHeading label="Career growth" title="The Next Chapter" />
        <p className="section-intro">
          The areas I want to develop as I grow toward technical leadership in
          quality and food safety.
        </p>
        <div className="growth-grid">
          {growth.map((g, i) => {
            const Icon = icons[i % icons.length]
            return (
              <article key={g.title} data-widget data-optic>
                <Icon strokeWidth={1.4} size={26} />
                <h3>{g.title}</h3>
                <ul>
                  {g.topics.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
function Contact() {
  const links = [
    { Icon: Mail, label: person.email, href: 'mailto:' + person.email },
    { Icon: Phone, label: person.phone, href: 'tel:' + person.telephone },
    { Icon: Linkedin, label: 'LinkedIn', href: person.linkedin },
    { Icon: Github, label: 'GitHub', href: person.github },
  ]
  return (
    <section className="section wrap contact" id="contact">
      <div>
        <p className="kicker">
          <i />
          Contact
        </p>
        <h2>
          Let’s talk <em>quality.</em>
        </h2>
        <p className="section-intro">{person.opportunities}</p>
        <a
          className="button primary"
          data-optic
          data-ripple
          href={'mailto:' + person.email}
        >
          <Mail size={16} />
          Email me <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="contact-info" data-widget>
        {links.map(({ Icon, label, href }) => (
          <a
            href={href}
            key={href}
            target={href.startsWith('https') ? '_blank' : undefined}
            rel={href.startsWith('https') ? 'noreferrer' : undefined}
          >
            <Icon />
            {label}
            <ArrowUpRight />
          </a>
        ))}
        <a href={media(person.resume)} download>
          <ArrowDownToLine />
          Download résumé
          <ArrowDownToLine />
        </a>
        <span>
          <MapPin />
          {person.location}
        </span>
        <p className="languages">{person.languages.join('  /  ')}</p>
      </div>
    </section>
  )
}
type Detail =
  | { type: 'instrument'; index: number }
  | { type: 'project'; index: number }
  | { type: 'graduation' }
  | { type: 'portrait' }
function Gallery({ index }: { index: number }) {
  const [slide, setSlide] = useState(0),
    m = instruments[index],
    photo = m.images[slide]
  return (
    <>
      <p>{m.description}</p>
      <figure className="gallery">
        <img src={media(photo.file)} alt={photo.caption} />
        <figcaption aria-live="polite">{photo.caption}</figcaption>
      </figure>
      <div className="gallery-controls">
        <button
          onClick={() =>
            setSlide((slide + m.images.length - 1) % m.images.length)
          }
          className="icon-button"
          aria-label="Previous photograph"
        >
          <ChevronLeft size={18} />
        </button>
        <span>
          {slide + 1} / {m.images.length}
        </span>
        <button
          onClick={() => setSlide((slide + 1) % m.images.length)}
          className="icon-button"
          aria-label="Next photograph"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </>
  )
}
function ProjectDetail({ index }: { index: number }) {
  const p = projects[index]
  return (
    <>
      <div className="project-status">
        <Check size={14} />
        {p.status} · {p.year}
      </div>
      <h3>Background &amp; objective</h3>
      <p>
        {p.background} {p.objective}
      </p>
      <h3>Abstract</h3>
      <p>{p.abstract}</p>
      <h3>Methodology</h3>
      <p>{p.methods.join(' · ')}</p>
      <h3>Tools &amp; software</h3>
      <div className="tags">
        {p.tools.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <h3>Reported outcomes</h3>
      <p>{p.outcome}</p>
      <h3>Future experiments</h3>
      <p>{p.next}</p>
      {p.images.map((im) => (
        <figure className="gallery" key={im.file}>
          <img src={media(im.file)} alt={im.caption} />
          <figcaption>{im.caption}</figcaption>
        </figure>
      ))}
    </>
  )
}
export function Portfolio() {
  const [detail, setDetail] = useState<Detail | null>(null)
  return (
    <>
      <main id="main">
        <Hero onProfile={() => setDetail({ type: 'portrait' })} />
        <Overview />
        <Career graduate={() => setDetail({ type: 'graduation' })} />
        <Expertise view={(index) => setDetail({ type: 'instrument', index })} />
        <Research view={(index) => setDetail({ type: 'project', index })} />
        <Growth />
        {articles.length > 0 && (
          <section className="section wrap">
            <SectionHeading label="Writing" title="Knowledge hub">
              <a className="text-link" href={base + 'knowledge/'}>
                Browse articles <ArrowRight size={16} />
              </a>
            </SectionHeading>
            <div className="article-list">
              {articles.slice(0, 3).map((a) => (
                <a
                  data-widget
                  key={a.slug}
                  href={base + 'knowledge/' + a.slug + '/'}
                >
                  <small>{a.category}</small>
                  <h3>{a.title}</h3>
                  <p>{a.summary}</p>
                </a>
              ))}
            </div>
          </section>
        )}
        <Contact />
      </main>
      {detail && (
        <Dialog
          title={
            detail.type === 'portrait'
              ? person.name
              : detail.type === 'graduation'
                ? 'MSc Biotechnology graduation'
                : detail.type === 'project'
                  ? projects[detail.index].title
                  : instruments[detail.index].title
          }
          onClose={() => setDetail(null)}
        >
          {detail.type === 'portrait' ? (
            <div className="profile-detail">
              <img
                src={media('portrait.jpg')}
                alt={'Portrait of ' + person.name}
              />
              <div>
                <h3>{positions[0].title}</h3>
                <p>{positions[0].company}</p>
                <p>{person.biography}</p>
                <p>{person.location}</p>
              </div>
            </div>
          ) : detail.type === 'graduation' ? (
            <figure className="gallery">
              <img
                src={media('graduation.jpg')}
                alt="Sajith receiving his degree at Nehru Arts and Science College"
              />
              <figcaption>
                25th Graduation Ceremony · Nehru Arts and Science College,
                Coimbatore
              </figcaption>
            </figure>
          ) : detail.type === 'project' ? (
            <ProjectDetail index={detail.index} />
          ) : (
            <Gallery index={detail.index} />
          )}
        </Dialog>
      )}
    </>
  )
}
