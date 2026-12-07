import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Compass,
  GraduationCap,
  Handshake,
  Newspaper,
  Sparkles,
} from 'lucide-react'
import LeadershipSection from './components/LeadershipSection.jsx'
import ParallaxImage from './components/ParallaxImage.jsx'
import Reveal from './components/Reveal.jsx'
import SectionHeading from './components/SectionHeading.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import {
  getSectorImageSrcSet,
  getSectorImageUrl,
  sectors,
} from './data/sectors.js'
import './App.css'

function HeroSection() {
  const heroRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90])
  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [1.04, 1.04] : [1.04, 1.14],
  )

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title" ref={heroRef}>
      <motion.img
        className="hero-section__image"
        src={getSectorImageUrl('photo-1486406146926-c627a92ad1ab', 2200)}
        srcSet={getSectorImageSrcSet('photo-1486406146926-c627a92ad1ab', [960, 1440, 1920])}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        style={{ y: imageY, scale: imageScale }}
        onError={(event) => {
          event.currentTarget.hidden = true
        }}
      />
      <div className="hero-section__shade" aria-hidden="true" />
      <div className="hero-section__lightfield" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <SiteHeader />

      <div className="site-container hero-section__content">
        <div className="hero-section__copy">
          <p className="eyebrow eyebrow--gold hero-section__item hero-section__item--one">
            RRC ZYVON PRIVATE LIMITED
          </p>
          <h1 id="hero-title" aria-label="Innovating Today. Transforming Tomorrow.">
            <span className="hero-section__word hero-section__word--one" aria-hidden="true">Innovating</span>{' '}
            <span className="hero-section__word hero-section__word--two" aria-hidden="true">Today.</span>
            <br aria-hidden="true" />
            <span className="hero-section__word hero-section__word--three" aria-hidden="true">Transforming</span>{' '}
            <span className="hero-section__word hero-section__word--four" aria-hidden="true">Tomorrow.</span>
          </h1>
          <p
            className="hero-section__description hero-section__item hero-section__item--three"
          >
            A diversified, innovation-driven business group exploring
            opportunities across established sectors and emerging industries.
          </p>
          <div className="hero-section__actions hero-section__item hero-section__item--four">
            <a className="button button--gold" href="#businesses">
              Explore Our Businesses
              <ArrowDownRight aria-hidden="true" size={17} />
            </a>
            <a className="button button--outline-light" href="#contact">
              Contact Us
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>

        <a className="hero-section__scroll" href="#about">
          <span>Discover RRC</span>
          <span className="hero-section__scroll-line" aria-hidden="true" />
          <ArrowDownRight aria-hidden="true" size={15} />
        </a>
      </div>
      <div className="hero-section__index" aria-hidden="true">
        RRC ZYVON <span>—</span> PRIVATE LIMITED
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="about-section section" id="about">
      <div className="site-container">
        <div className="about-section__intro">
          <Reveal>
            <SectionHeading
              eyebrow="About RRC"
              title={<>A group built on<br />possibility.</>}
              description="RRC ZYVON PRIVATE LIMITED is a diversified, innovation-driven business group with a long-term outlook. We look toward ideas and opportunities that can contribute to a more connected and resilient future."
            />
          </Reveal>

          <Reveal className="about-section__visual" delay={0.1}>
            <ParallaxImage
              src={getSectorImageUrl('photo-1497366754035-f200968a6e72', 1100)}
              srcSet={getSectorImageSrcSet('photo-1497366754035-f200968a6e72', [640, 960, 1280])}
              sizes="(max-width: 800px) 100vw, 55vw"
              alt=""
              loading="lazy"
              onError={(event) => {
                event.currentTarget.hidden = true
              }}
            />
            <div className="about-section__visual-caption">
              <span className="about-section__visual-rule" aria-hidden="true" />
              <p>Purpose in every possibility</p>
            </div>
          </Reveal>
        </div>

        <div className="principles-grid">
          <Reveal className="principle-card">
            <p className="eyebrow">01 / Our vision</p>
            <h3>A future shaped by responsible enterprise.</h3>
            <p>
              We aspire to help shape a future where bold ideas and responsible
              business expand opportunity.
            </p>
          </Reveal>
          <Reveal className="principle-card" delay={0.08}>
            <p className="eyebrow">02 / Our mission</p>
            <h3>Build with purpose. Think beyond today.</h3>
            <p>
              Our mission is to explore new possibilities, nurture innovation
              and create lasting value across the group.
            </p>
          </Reveal>
          <Reveal className="principle-card" delay={0.16}>
            <p className="eyebrow">03 / Our ambition</p>
            <h3>Connect established sectors with what comes next.</h3>
            <p>
              We take a long view, staying open to emerging industries,
              meaningful partnerships and responsible growth.
            </p>
          </Reveal>
        </div>
        <p className="editorial-note">
          Vision and mission language is presented as an initial brand direction
          for RRC review.
        </p>
      </div>
    </section>
  )
}

function BusinessPortfolio({ onSectorEnquiry }) {
  return (
    <section className="portfolio-section section section--dark" id="businesses">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            eyebrow="Our business portfolio"
            title="A wide horizon of opportunity."
            description="Twenty sectors, connected by a belief in progress, ingenuity and long-term thinking."
            light
          />
        </Reveal>

        <div className="sector-grid">
          {sectors.map(({ slug, title, image, alt }, index) => (
            <Reveal
              className={`sector-card${index % 5 === 0 ? ' sector-card--feature' : ''}`}
              id={`sector-${slug}`}
              key={title}
              delay={(index % 4) * 0.045}
            >
              <a
                className="sector-card__link"
                href={`#enquiry-${slug}`}
                aria-label={`Enquire about ${title}`}
                onClick={() => onSectorEnquiry(title)}
              >
                <div className="sector-card__image-wrap">
                  <img
                    className="sector-card__image"
                    src={getSectorImageUrl(image, 720)}
                    srcSet={getSectorImageSrcSet(image, [400, 640, 900])}
                    sizes="(min-width: 1280px) 19rem, (max-width: 608px) 46vw, (max-width: 1088px) 31vw, 23vw"
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      event.currentTarget.hidden = true
                    }}
                  />
                  <span className="sector-card__number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="sector-card__explore" aria-hidden="true">
                    Explore this sector
                  </span>
                  <span className="sector-card__arrow" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
                <div className="sector-card__caption">
                  <h3>{title}</h3>
                  <span className="sector-card__rule" aria-hidden="true" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function InnovationSection() {
  return (
    <section className="innovation-section section" id="innovation">
      <div className="site-container innovation-section__layout">
        <Reveal className="innovation-section__visual">
          <ParallaxImage
            src={getSectorImageUrl('photo-1518770660439-4636190af475', 1200)}
            srcSet={getSectorImageSrcSet('photo-1518770660439-4636190af475', [640, 960, 1280])}
            sizes="(max-width: 800px) 100vw, 55vw"
            alt=""
            loading="lazy"
            onError={(event) => {
              event.currentTarget.hidden = true
            }}
          />
          <svg
            className="innovation-section__network"
            viewBox="0 0 800 600"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M0 390h158l74-74h111m457-85H643l-90 90H432M190 600V475l82-82h96M800 390H671l-75 75v135M453 0v118l-81 81H246" />
            <path d="M0 445h125l83-83h142m450-110H662l-75 75H475M231 0v107l78 78h106m385 270H706l-64 64v81" />
            <circle cx="343" cy="316" r="4" />
            <circle cx="553" cy="321" r="4" />
            <circle cx="390" cy="185" r="4" />
            <circle cx="596" cy="465" r="4" />
            <circle cx="208" cy="362" r="4" />
          </svg>
          <div className="innovation-section__visual-label">
            <Sparkles aria-hidden="true" size={18} />
            <span>Building what's next</span>
          </div>
        </Reveal>

        <Reveal className="innovation-section__copy" delay={0.1}>
          <SectionHeading
            eyebrow="Innovation & technology"
            title="Progress begins with a better question."
          />
          <p>
            Innovation is central to how we think about the future. We are
            interested in the possibilities of research, artificial
            intelligence and emerging technologies - and in applying them with
            care, curiosity and purpose.
          </p>
          <p>
            As RRC continues to develop, this is where our ideas, areas of
            exploration and technology outlook will take shape.
          </p>
          <a className="text-link" href="#contact">
            Explore a conversation <ArrowRight aria-hidden="true" size={17} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

function GlobalVisionSection() {
  return (
    <section className="global-section section section--dark" id="global-presence">
      <div className="site-container global-section__layout">
        <Reveal className="global-section__copy">
          <SectionHeading
            eyebrow="A global vision"
            title="A wider world. A longer view."
            description="RRC looks ahead with a global perspective - open to ideas, collaboration and opportunity wherever the future leads."
            light
          />
          <p className="global-section__note">
            Our presence and markets will be shared here as they are confirmed.
          </p>
        </Reveal>

        <Reveal className="global-section__globe" delay={0.12}>
          <div className="globe-art" aria-hidden="true">
            <span className="globe-art__orbit globe-art__orbit--one" />
            <span className="globe-art__orbit globe-art__orbit--two" />
            <svg className="globe-art__network" viewBox="0 0 400 400" focusable="false">
              <path d="M66 212C132 145 185 263 250 189S329 163 348 197" />
              <path d="M83 263C151 204 208 310 283 238S329 224 340 235" />
              <circle cx="66" cy="212" r="3" />
              <circle cx="250" cy="189" r="3" />
              <circle cx="348" cy="197" r="3" />
              <circle cx="283" cy="238" r="3" />
            </svg>
            <span className="globe-art__particle globe-art__particle--one" />
            <span className="globe-art__particle globe-art__particle--two" />
            <span className="globe-art__particle globe-art__particle--three" />
            <span className="globe-art__longitude" />
            <span className="globe-art__latitude globe-art__latitude--one" />
            <span className="globe-art__latitude globe-art__latitude--two" />
            <Compass className="globe-art__compass" strokeWidth={0.8} />
          </div>
          <p className="global-section__caption">
            <span className="global-section__caption-dot" />
            Global outlook / local understanding
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function StakeholderSection() {
  return (
    <section className="stakeholder-section section section--cream">
      <div className="site-container stakeholder-grid">
        <Reveal className="stakeholder-card" id="partnerships">
          <span className="stakeholder-card__icon" aria-hidden="true">
            <Handshake size={23} strokeWidth={1.5} />
          </span>
          <p className="eyebrow">Partnerships</p>
          <h2>Good partnerships make bigger things possible.</h2>
          <p>
            We welcome conversations with organisations and people who share a
            thoughtful, long-term approach to opportunity.
          </p>
          <a className="text-link" href="#contact">
            Partnership enquiries <ArrowRight aria-hidden="true" size={17} />
          </a>
        </Reveal>

        <Reveal className="stakeholder-card stakeholder-card--dark" id="investors" delay={0.12}>
          <span className="stakeholder-card__icon" aria-hidden="true">
            <Compass size={23} strokeWidth={1.5} />
          </span>
          <p className="eyebrow">Investor relations</p>
          <h2>Clarity, trust and a long-term perspective.</h2>
          <p>
            Investor information and updates will be shared through this
            channel as they become available.
          </p>
          <a className="text-link" href="#contact">
            Investor enquiries <ArrowRight aria-hidden="true" size={17} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

function NewsCareersSection() {
  return (
    <section className="updates-section section">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            eyebrow="News & careers"
            title="The next chapter starts here."
            description="Follow RRC's journey and discover future ways to be part of it."
          />
        </Reveal>

        <div className="updates-grid">
          <Reveal className="update-card" id="news">
            <span className="update-card__icon" aria-hidden="true">
              <Newspaper size={23} strokeWidth={1.5} />
            </span>
            <p className="eyebrow">News & announcements</p>
            <h3>What's taking shape at RRC.</h3>
            <p>Company announcements and updates will be shared here.</p>
            <a className="text-link" href="#contact">
              News enquiries <ArrowRight aria-hidden="true" size={17} />
            </a>
          </Reveal>

          <Reveal className="update-card" id="careers" delay={0.08}>
            <span className="update-card__icon" aria-hidden="true">
              <BriefcaseBusiness size={23} strokeWidth={1.5} />
            </span>
            <p className="eyebrow">Careers</p>
            <h3>Make room for possibility.</h3>
            <p>Career opportunities will be listed as roles are confirmed.</p>
            <a className="text-link" href="#contact">
              Career enquiries <ArrowRight aria-hidden="true" size={17} />
            </a>
          </Reveal>

          <Reveal className="update-card" delay={0.16}>
            <span className="update-card__icon" aria-hidden="true">
              <GraduationCap size={23} strokeWidth={1.5} />
            </span>
            <p className="eyebrow">Internships</p>
            <h3>Learn, contribute, grow.</h3>
            <p>Internship information will be added when programmes are confirmed.</p>
            <a className="text-link" href="#contact">
              Internship enquiries <ArrowRight aria-hidden="true" size={17} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ContactSection({ selectedSector }) {
  const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    enquiryType: 'Business enquiry',
    message: '',
    website: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formStatus, setFormStatus] = useState('')

  function updateForm(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function submitEnquiry(event) {
    event.preventDefault()
    if (form.website) return
    if (form.name.trim().length < 2) {
      setFormStatus('Please enter your name.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setFormStatus('Please enter a valid email address.')
      return
    }
    if (form.message.trim().length < 10) {
      setFormStatus('Please provide a message of at least 10 characters.')
      return
    }

    if (!emailJsPublicKey || !emailJsServiceId || !emailJsTemplateId) {
      setFormStatus('The contact form is not configured yet. Please email chourasiarrc@gmail.com directly.')
      return
    }

    setIsSubmitting(true)
    setFormStatus('')
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: emailJsPublicKey,
          service_id: emailJsServiceId,
          template_id: emailJsTemplateId,
          template_params: {
            name: form.name.trim(),
            time: new Date().toLocaleString(),
            from_name: form.name.trim(),
            email: form.email.trim(),
            from_email: form.email.trim(),
            phone: form.phone.trim() || 'Not provided',
            subject: `${form.enquiryType} — ${form.name.trim()}`,
            enquiry_type: form.enquiryType,
            message: form.message.trim(),
          },
        }),
      })

      if (!response.ok) {
        setFormStatus('EmailJS could not send your enquiry. Please try again or email chourasiarrc@gmail.com.')
        return
      }

      setForm({
        name: '',
        email: '',
        phone: '',
        enquiryType: 'Business enquiry',
        message: '',
        website: '',
      })
      setFormStatus('Thank you. Your enquiry has been sent.')
    } catch {
      setFormStatus('Unable to reach EmailJS. Please try again or email chourasiarrc@gmail.com.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="site-container contact-section__inner">
        <div className="contact-section__sector-targets" aria-hidden="true">
          {sectors.map(({ slug }) => (
            <span
              className="contact-section__sector-target"
              id={`enquiry-${slug}`}
              key={slug}
            />
          ))}
        </div>
        <Reveal className="contact-section__copy">
          <p className="eyebrow eyebrow--gold">Start a conversation</p>
          <h2>Let's create what comes next.</h2>
          <p>
            For business, partnership, investor, career or media enquiries,
            connect with RRC ZYVON PRIVATE LIMITED.
          </p>
          {selectedSector && (
            <p className="contact-section__selection" aria-live="polite">
              Sector of interest: <strong>{selectedSector}</strong>
            </p>
          )}
          <a className="contact-section__email" href="mailto:chourasiarrc@gmail.com">
            chourasiarrc@gmail.com
          </a>
        </Reveal>
        <Reveal className="contact-section__form-wrap" delay={0.1}>
          <form className="contact-form" onSubmit={submitEnquiry} noValidate>
            <div className="contact-form__honeypot" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex="-1"
                autoComplete="off"
                value={form.website}
                onChange={updateForm}
              />
            </div>
            <div className="contact-form__row">
              <label>
                Name <span aria-hidden="true">*</span>
                <input name="name" type="text" autoComplete="name" required minLength="2" value={form.name} onChange={updateForm} />
              </label>
              <label>
                Email <span aria-hidden="true">*</span>
                <input name="email" type="email" autoComplete="email" required value={form.email} onChange={updateForm} />
              </label>
            </div>
            <div className="contact-form__row">
              <label>
                Phone
                <input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={updateForm} />
              </label>
              <label>
                Enquiry type
                <select name="enquiryType" value={form.enquiryType} onChange={updateForm}>
                  <option>Business enquiry</option>
                  <option>Partnership enquiry</option>
                  <option>Investor enquiry</option>
                  <option>Career enquiry</option>
                  <option>Media enquiry</option>
                  <option>Other enquiry</option>
                </select>
              </label>
            </div>
            <label>
              Message <span aria-hidden="true">*</span>
              <textarea name="message" required minLength="10" rows="5" value={form.message} onChange={updateForm} />
            </label>
            <button className="button button--gold" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send enquiry'}
              <ArrowUpRight aria-hidden="true" size={17} />
            </button>
            <p className="contact-form__status" role="status" aria-live="polite">{formStatus}</p>
            <p className="contact-form__notice">
              Enquiries are sent using EmailJS. If the form is not configured, email{' '}
              <a href="mailto:chourasiarrc@gmail.com">chourasiarrc@gmail.com</a> directly.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function getSectorFromHash() {
  const prefix = '#enquiry-'
  if (!window.location.hash.startsWith(prefix)) return null

  const slug = window.location.hash.slice(prefix.length)
  return sectors.find((sector) => sector.slug === slug)?.title ?? null
}

export default function App() {
  const [selectedSector, setSelectedSector] = useState(getSectorFromHash)

  useEffect(() => {
    function syncSectorWithHash() {
      setSelectedSector(getSectorFromHash())
    }

    window.addEventListener('hashchange', syncSectorWithHash)
    return () => window.removeEventListener('hashchange', syncSectorWithHash)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <HeroSection />
      <main id="main-content">
        <AboutSection />
        <BusinessPortfolio onSectorEnquiry={setSelectedSector} />
        <InnovationSection />
        <GlobalVisionSection />
        <LeadershipSection />
        <StakeholderSection />
        <NewsCareersSection />
        <ContactSection selectedSector={selectedSector} />
      </main>
      <SiteFooter />
    </>
  )
}
