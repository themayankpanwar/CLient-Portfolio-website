import { ArrowLeft } from 'lucide-react'
import BrandMark from './BrandMark.jsx'

const updatedDate = 'December 8, 2026'

const legalPages = {
  terms: {
    title: 'Terms & Conditions',
    intro: 'These terms apply to your access to and use of the RRC ZYVON PRIVATE LIMITED website. By using this website, you agree to these terms.',
    sections: [
      {
        title: 'About this website',
        paragraphs: [
          'This website is operated by RRC ZYVON PRIVATE LIMITED (RRC) to provide general information about the company, its areas of interest and ways to contact us.',
          'We may update, change or remove website content at any time. We do not guarantee that the website or any particular content will always be available or current.',
        ],
      },
      {
        title: 'Acceptable use',
        paragraphs: [
          'You may use this website only for lawful purposes. You must not misuse the website, attempt to gain unauthorised access to it or its systems, disrupt its operation, or use it to transmit unlawful, harmful or misleading material.',
        ],
      },
      {
        title: 'Intellectual property',
        paragraphs: [
          'Unless otherwise stated, website text, design, branding, logos and other materials are owned by or used under licence by RRC. You may view and print pages for personal, non-commercial reference. Reproduction, distribution or commercial use requires prior permission from the relevant rights holder.',
        ],
      },
      {
        title: 'Enquiries and business discussions',
        paragraphs: [
          'Submitting an enquiry does not create a contract, partnership, employment, agency or other business relationship. Do not send confidential, sensitive or proprietary information through the contact form unless RRC has specifically requested it through an appropriate channel.',
        ],
      },
      {
        title: 'Third-party websites',
        paragraphs: [
          'This website may link to third-party websites or services. These are provided for convenience; RRC does not control or endorse their content, availability or privacy practices. Your use of them is subject to their own terms and policies.',
        ],
      },
      {
        title: 'No warranty and limitation of liability',
        paragraphs: [
          'The website is provided on an “as is” and “as available” basis. To the extent permitted by applicable law, RRC makes no warranty that the website will be uninterrupted, error-free, secure or suitable for a particular purpose.',
          'To the extent permitted by applicable law, RRC is not liable for indirect or consequential loss arising from use of, or inability to use, this website. Nothing in these terms excludes liability that cannot lawfully be excluded or limited.',
        ],
      },
      {
        title: 'Changes and contact',
        paragraphs: [
          'We may revise these terms by publishing an updated version on this page. The “Last updated” date indicates when the page was most recently revised. Questions about these terms can be sent to chourasiarrc@gmail.com.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    intro: 'This policy explains how RRC ZYVON PRIVATE LIMITED handles information submitted through this website and how to contact us with a privacy request.',
    sections: [
      {
        title: 'Information you provide',
        paragraphs: [
          'When you use the contact form, you may provide your name, email address, optional phone number, enquiry type and message. Please do not include sensitive personal information in your enquiry.',
        ],
      },
      {
        title: 'How we use information',
        paragraphs: [
          'We use enquiry information to review and respond to your message, communicate with you about your enquiry, maintain appropriate business records and protect the website and our services.',
        ],
      },
      {
        title: 'Email and service providers',
        paragraphs: [
          'Contact form submissions are sent through EmailJS, an email delivery provider, to RRC at chourasiarrc@gmail.com. EmailJS and other providers that help operate the website may process information on our behalf. Their own privacy terms may also apply.',
          'We do not sell personal information submitted through this website. We may disclose information where required by law or where reasonably necessary to protect rights, safety or the security of our services.',
        ],
      },
      {
        title: 'Retention and security',
        paragraphs: [
          'We keep enquiry information only for as long as reasonably needed to respond, maintain relevant records and meet applicable legal or operational requirements. We use reasonable measures to protect information, but no internet transmission or storage method can be guaranteed to be completely secure.',
        ],
      },
      {
        title: 'Your choices and requests',
        paragraphs: [
          'Depending on applicable law, you may be able to request access to, correction of or deletion of personal information you have provided. To make a request, email chourasiarrc@gmail.com. We may need to retain some information where required by law or for legitimate record-keeping purposes.',
        ],
      },
      {
        title: 'Third-party links and international processing',
        paragraphs: [
          'Links to social networks and other external websites are governed by those services’ own privacy policies. Providers such as EmailJS may process information in locations outside your country; their policies describe their handling and safeguards.',
        ],
      },
      {
        title: 'Changes and contact',
        paragraphs: [
          'We may update this policy from time to time by publishing a revised version here. The “Last updated” date indicates when it was most recently revised. For privacy questions or requests, contact chourasiarrc@gmail.com.',
        ],
      },
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    intro: 'The information on this website is provided for general informational purposes by RRC ZYVON PRIVATE LIMITED.',
    sections: [
      {
        title: 'No professional or investment advice',
        paragraphs: [
          'Nothing on this website is legal, financial, tax, investment or other professional advice. You should obtain independent advice relevant to your circumstances before making decisions.',
          'References to investors, sectors, opportunities or business activities are informational only. Nothing on this website is an offer to sell, or a solicitation to buy, securities or other financial products, or an invitation to enter into a transaction.',
        ],
      },
      {
        title: 'Forward-looking and illustrative information',
        paragraphs: [
          'Descriptions of plans, ambitions, areas of exploration, future opportunities or expected developments reflect general intentions or current views and may change. They are not guarantees of future performance, outcomes, projects or market presence.',
        ],
      },
      {
        title: 'Accuracy and availability',
        paragraphs: [
          'We aim to keep website information useful and current, but it may be incomplete, become outdated or contain errors. RRC makes no representation or warranty as to its accuracy, completeness or availability, to the extent permitted by applicable law.',
        ],
      },
      {
        title: 'External links and limitation',
        paragraphs: [
          'Third-party links are provided for convenience and do not imply endorsement. RRC is not responsible for third-party content, services or privacy practices.',
          'To the extent permitted by applicable law, RRC disclaims liability for loss arising from reliance on website information or use of linked third-party services. Nothing here limits liability that cannot lawfully be limited.',
        ],
      },
      {
        title: 'Contact',
        paragraphs: [
          'For questions about this disclaimer or the information on this website, contact chourasiarrc@gmail.com.',
        ],
      },
    ],
  },
}

export default function LegalPage({ page }) {
  const content = legalPages[page]
  if (!content) throw new Error(`Unknown legal page: ${page}`)

  return (
    <div className="legal-page">
      <header className="site-container legal-page__header">
        <a href="./index.html" aria-label="RRC ZYVON PRIVATE LIMITED, home">
          <BrandMark compact />
        </a>
        <a className="legal-page__back" href="./index.html">
          <ArrowLeft aria-hidden="true" size={16} />
          Back to website
        </a>
      </header>
      <main className="legal-page__article">
        <p className="eyebrow eyebrow--gold">RRC ZYVON PRIVATE LIMITED</p>
        <h1>{content.title}</h1>
        <p className="legal-page__updated">Last updated: {updatedDate}</p>
        <p className="legal-page__intro">{content.intro}</p>
        {content.sections.map(({ title, paragraphs }) => (
          <section className="legal-page__section" key={title}>
            <h2>{title}</h2>
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
      </main>
      <footer className="site-container legal-page__footer">
        <p>© {new Date().getFullYear()} RRC ZYVON PRIVATE LIMITED.</p>
        <nav aria-label="Legal information">
          <a href="./terms.html">Terms &amp; Conditions</a>
          <a href="./privacy-policy.html">Privacy Policy</a>
          <a href="./disclaimer.html">Disclaimer</a>
        </nav>
      </footer>
    </div>
  )
}
