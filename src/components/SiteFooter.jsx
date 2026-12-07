import { ArrowUpRight } from 'lucide-react'
import BrandMark from './BrandMark.jsx'
import { sectors } from '../data/sectors.js'

const footerNavigation = [
  { label: 'About RRC', href: '#about' },
  { label: 'Innovation', href: '#innovation' },
  { label: 'Investor relations', href: '#investors' },
  { label: 'Partnerships', href: '#partnerships' },
  { label: 'Careers', href: '#careers' },
  { label: 'News', href: '#news' },
]

const socialPlatforms = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/groups/40998139' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/18z295DMtp/' },
  { label: 'Instagram', href: 'https://www.instagram.com/rrc20_26?fqnt=MXJuazJscGFoeDhsZg==' },
  { label: 'X', href: 'https://x.com/RRCPrivate' },
]

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="site-footer__main">
          <div className="site-footer__identity">
            <a className="site-footer__brand" href="#home" aria-label="RRC ZYVON PRIVATE LIMITED, home">
              <BrandMark compact />
            </a>
            <p>
              Innovating today. Transforming tomorrow. A diversified business
              group with a long-term view.
            </p>
          </div>

          <nav className="site-footer__column" aria-label="Footer navigation">
            <h2 className="site-footer__heading">Explore</h2>
            <ul>
              {footerNavigation.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="site-footer__column site-footer__sectors" aria-label="Business sectors">
            <h2 className="site-footer__heading">Our sectors</h2>
            <ul>
              {sectors.map(({ slug, title }) => (
                <li key={title}>
                  <a href={`#sector-${slug}`}>{title}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__column" id="contact-details">
            <h2 className="site-footer__heading">Contact</h2>
            <a className="site-footer__email" href="mailto:chourasiarrc@gmail.com">
              chourasiarrc@gmail.com
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} RRC ZYVON PRIVATE LIMITED. All rights reserved.</p>
          <nav className="site-footer__legal" aria-label="Legal information">
            <a href="./terms.html">Terms &amp; Conditions</a>
            <a href="./privacy-policy.html">Privacy Policy</a>
            <a href="./disclaimer.html">Disclaimer</a>
          </nav>
          <nav className="site-footer__social-nav" aria-label="Social media">
            <ul className="site-footer__social">
              {socialPlatforms.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href="#home">Back to top <ArrowUpRight aria-hidden="true" size={14} /></a>
        </div>
      </div>
    </footer>
  )
}
