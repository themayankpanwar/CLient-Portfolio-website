import { ArrowLeft, ArrowUp } from 'lucide-react'
import BrandMark from './BrandMark.jsx'

const updatedDate = '8 December 2026'

const legalPages = {
  terms: {
    title: 'Terms & Conditions',
    intro: 'Please read these terms before using this website. They explain the basis on which RRC ZYVON PRIVATE LIMITED provides its website and responds to enquiries.',
    sections: [
      {
        id: 'terms-acceptance',
        title: 'Introduction and acceptance of terms',
        paragraphs: [
          'These Terms & Conditions apply to your access to and use of the RRC ZYVON PRIVATE LIMITED website (“RRC”, “we”, “us” or “our”). By accessing or using the website, you agree to these terms. If you do not agree, please do not use the website.',
          'These terms apply to the website and its content only. A separate written agreement may govern any products, services, employment, investment or other business relationship with RRC.',
        ],
      },
      {
        id: 'terms-about-rrc',
        title: 'About RRC ZYVON PRIVATE LIMITED',
        paragraphs: [
          'RRC describes itself on this website as a diversified, innovation-driven business group exploring opportunities across established sectors and emerging industries. The portfolio includes areas such as technology, manufacturing, finance, healthcare, energy, logistics, education and other sectors.',
          'A sector, theme or opportunity appearing on the website is not a representation that RRC currently operates a business, offers a service or has an active project in that area. The website does not provide a complete catalogue of products or services.',
        ],
      },
      {
        id: 'terms-eligibility',
        title: 'Eligibility to use the website',
        paragraphs: [
          'You may use the website only where doing so is lawful and you are legally capable of agreeing to these terms. If you are not legally capable of entering into an agreement, you should use the website only with the involvement and permission of a parent, guardian or other person legally responsible for you, as applicable.',
        ],
      },
      {
        id: 'terms-user-responsibilities',
        title: 'Website use and user responsibilities',
        paragraphs: [
          'You must use the website lawfully and responsibly. You must not attempt to gain unauthorised access to the website, its hosting environment or related systems; disrupt or impair their operation; introduce malicious code; misrepresent your identity; or use the website to transmit unlawful, infringing, deceptive or harmful material.',
          'You must not copy, scrape, republish or commercially exploit website content except where permitted by law or with permission from the relevant rights holder. Nothing in this section restricts rights that cannot lawfully be restricted.',
        ],
      },
      {
        id: 'terms-content',
        title: 'Website content and information',
        paragraphs: [
          'The website provides general corporate information, descriptions of areas of interest, leadership details and ways to contact RRC. Some statements describe aspirations, possible future activity or developing plans. Content may be incomplete, illustrative or changed without notice.',
          'Website information is not a binding offer, commitment, quotation or professional recommendation. Any proposal, transaction, engagement or service is subject to separate discussion, due diligence and, where applicable, a written agreement.',
        ],
      },
      {
        id: 'terms-intellectual-property',
        title: 'Intellectual property rights',
        paragraphs: [
          'Unless a different rights holder is identified, the website text, design, logos, branding and other materials are owned by or licensed to RRC. Third-party names, marks, photographs and other materials remain the property of their respective owners and may be used under separate licences.',
          'You may view the website and make a reasonable personal, non-commercial copy for reference. You may not reproduce, adapt, distribute, publish or commercially use website materials without permission from the relevant rights holder, except where applicable law permits.',
        ],
      },
      {
        id: 'terms-enquiries',
        title: 'Enquiries and information submitted by you',
        paragraphs: [
          'The contact form is provided to send business, partnership, investor, career, media and other enquiries to RRC. Submitting an enquiry does not create a contract, partnership, employment, agency, fiduciary or other business relationship, and does not guarantee a response or acceptance of a proposal.',
          'Do not submit confidential, security-sensitive or highly sensitive personal information through the form. Information submitted through the form is handled as described in our Privacy Policy.',
        ],
      },
      {
        id: 'terms-third-party',
        title: 'Third-party websites and services',
        paragraphs: [
          'The website contains links to external social networks and may load images from third-party services. These services are not controlled by RRC. A link or image does not by itself mean that RRC endorses the provider, its content or its practices.',
          'Your interaction with a third-party website or service is governed by that provider’s terms and privacy notices. RRC is not responsible for third-party content, availability or practices, except to the extent liability cannot lawfully be excluded.',
        ],
      },
      {
        id: 'terms-availability',
        title: 'Website availability and modifications',
        paragraphs: [
          'We may update, suspend or discontinue any part of the website, including content or features, at any time. We do not guarantee uninterrupted access, compatibility with every device or browser, or that all content will always be current.',
        ],
      },
      {
        id: 'terms-suspension',
        title: 'Suspension or termination of access',
        paragraphs: [
          'We may restrict or suspend access where reasonably necessary to protect the website, investigate misuse, comply with law or address a security or operational issue. We will not use this section to exclude any rights or remedies that applicable law makes mandatory.',
        ],
      },
      {
        id: 'terms-liability',
        title: 'Limitation of liability',
        paragraphs: [
          'The website is provided for general information on an “as available” basis. To the extent permitted by applicable law, RRC does not warrant that the website will be uninterrupted, error-free, secure or suitable for a particular purpose.',
          'To the extent permitted by applicable law, RRC is not liable for indirect or consequential loss arising from use of, inability to use, or reliance on the website. Nothing in these terms excludes or limits liability that cannot lawfully be excluded or limited, or any mandatory rights you may have.',
        ],
      },
      {
        id: 'terms-indemnification',
        title: 'Indemnification',
        paragraphs: [
          'To the extent permitted by applicable law, you agree to indemnify RRC against third-party claims and reasonable costs arising directly from your unlawful use of the website or infringement of another person’s rights. This does not apply to the extent a claim results from RRC’s own breach or fault, and does not limit rights or remedies that cannot lawfully be limited.',
        ],
        reviewNote: 'Have legal counsel confirm that the scope and enforceability of this clause are appropriate before publication.',
      },
      {
        id: 'terms-governing-law',
        title: 'Governing law and jurisdiction',
        paragraphs: [
          'The governing law and competent courts have not been specified because the company’s registered-office jurisdiction has not been verified from the information available for this website. Any final governing-law or jurisdiction clause must be confirmed by RRC and reviewed by its legal adviser before publication.',
          'Nothing in this section limits mandatory protections or jurisdictional rights that apply to a visitor under applicable law.',
        ],
        reviewNote: 'Confirm the registered-office State or Union Territory and the governing law and competent courts, if appropriate.',
      },
      {
        id: 'terms-changes',
        title: 'Changes to these terms',
        paragraphs: [
          'We may revise these terms by publishing an updated version on this page. The “Last updated” date identifies the date of the current website text. Continued use after an update is subject to applicable law and does not override any separate written agreement.',
        ],
      },
      {
        id: 'terms-contact',
        title: 'Contact information',
        paragraphs: [
          'Questions about these terms may be sent to RRC ZYVON PRIVATE LIMITED at chourasiarrc@gmail.com.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    intro: 'This Privacy Policy describes information handled through the RRC ZYVON PRIVATE LIMITED website, including its contact form and external services. It reflects the website implementation reviewed on 8 December 2026.',
    sections: [
      {
        id: 'privacy-introduction',
        title: 'Introduction',
        paragraphs: [
          'RRC ZYVON PRIVATE LIMITED (“RRC”, “we”, “us” or “our”) uses this website to provide corporate information and receive enquiries. This policy explains what information the current website collects or transmits, why it is used, and how to contact us about it.',
          'This notice describes the website’s current functionality and does not limit any rights or protections provided by applicable law. Applicable obligations depend on the law in force and the commencement of relevant provisions.',
        ],
      },
      {
        id: 'privacy-information-collected',
        title: 'Information we collect',
        paragraphs: [
          'If you submit the contact form, the fields are name, email address, optional phone number, enquiry type and message. The website also adds a browser-generated submission time to the email sent to RRC. The form does not ask for a postal address, account password, payment details or government identification number.',
          'If you contact RRC directly by email, we receive the information and any attachments you choose to include in that message.',
        ],
      },
      {
        id: 'privacy-contact-form',
        title: 'Personal information submitted through the contact form',
        paragraphs: [
          'When the form is configured, its fields are sent to EmailJS for delivery to chourasiarrc@gmail.com. EmailJS receives the submitted form fields and may process them according to its service settings and privacy terms. A hidden anti-spam field is checked by the website; if it is filled, the submission is stopped in the browser rather than sent.',
          'If the form is not configured, the site provides a direct email link instead. Information you send through your own email application is handled by your email provider and the recipient’s mailbox.',
        ],
      },
      {
        id: 'privacy-automatic-information',
        title: 'Automatically collected information',
        paragraphs: [
          'The website application does not implement analytics, advertising pixels, user accounts or behavioural tracking. The site is configured for delivery as Cloudflare Workers static assets; when that deployment is used, Cloudflare and network providers may process connection and security information such as IP address, browser or device details, request time and diagnostic logs under their own service settings and policies.',
          'The site loads some illustrative images from images.unsplash.com. A browser request for an image may disclose technical request information to that provider. The site does not embed social-media widgets; social platforms receive information when you follow a social link and interact with their service.',
        ],
      },
      {
        id: 'privacy-use',
        title: 'How we use information',
        paragraphs: [
          'RRC uses enquiry information to understand and respond to your request, communicate about a potential business discussion, maintain relevant correspondence and records, and protect the website and its services. Technical information processed by hosting or delivery providers may be used by those providers to deliver, secure and troubleshoot their services.',
        ],
      },
      {
        id: 'privacy-cookies',
        title: 'Cookies and similar technologies',
        paragraphs: [
          'The website application code reviewed for this policy does not set or read cookies and does not integrate cookie-based analytics or advertising technologies. Hosting infrastructure or third-party services may use their own cookies or similar technical mechanisms when you access their services; those providers’ notices and settings apply.',
        ],
        reviewNote: 'Verify the production Cloudflare configuration and EmailJS settings for cookies, analytics, logs and other processing not visible in the website source.',
      },
      {
        id: 'privacy-sharing',
        title: 'Data sharing and disclosure',
        paragraphs: [
          'RRC may make enquiry information available to personnel who need it to review or respond to the enquiry, and to service providers that support email delivery, website hosting, security or operation. Providers process information under their own terms and the arrangements configured for the service.',
          'The current website code does not send contact-form submissions to advertising platforms. Information may also be disclosed where required by law or where reasonably necessary to protect people, rights, property or website security.',
        ],
        reviewNote: 'Confirm whether any separate company system or communication channel processes information from website enquiries beyond the website and providers described here.',
      },
      {
        id: 'privacy-third-party-services',
        title: 'Third-party services and external links',
        paragraphs: [
          'The current implementation uses EmailJS for contact-form delivery, is configured for Cloudflare Workers static asset hosting, and requests illustrative images from Unsplash. A user’s browser connects to Unsplash to load those images. Social links navigate to LinkedIn, Facebook, Instagram and X; those platforms are not embedded in the site.',
          'Each provider operates under its own terms and privacy practices. Review the relevant provider notices before using those services. RRC does not control how an external service uses information it receives directly from your browser.',
        ],
      },
      {
        id: 'privacy-storage-security',
        title: 'Data storage and security',
        paragraphs: [
          'The website does not store form submissions in its own application database. Contact-form messages are sent to EmailJS for delivery to the RRC email address identified above. EmailJS may process or retain submission records according to the account configuration and its own policies.',
          'The security controls that protect the receiving mailbox and provider accounts depend on their current settings. No internet transmission or storage method can be guaranteed to be completely secure.',
        ],
        reviewNote: 'Confirm who can access the receiving mailbox, the EmailJS history settings, account security controls and any other systems that store enquiry messages.',
      },
      {
        id: 'privacy-retention',
        title: 'Data retention',
        paragraphs: [
          'The website code does not set a fixed retention period. Enquiry information may remain in the receiving mailbox or service-provider records until RRC or the provider deletes it under their respective settings and practices. RRC should retain information only for as long as reasonably necessary for the enquiry, legitimate record-keeping and applicable legal requirements.',
        ],
        reviewNote: 'Establish and document actual retention periods for the company mailbox and EmailJS submission history.',
      },
      {
        id: 'privacy-rights',
        title: 'Privacy requests and choices',
        paragraphs: [
          'You may contact RRC to ask about personal information you have submitted or to request a correction or deletion. RRC will consider requests under applicable requirements, verify the request where reasonably necessary, and explain if information must be retained for a legal or operational reason.',
          'The rights and procedures available depend on the law and provisions in force at the time of the request. This policy does not promise a statutory right before it becomes applicable.',
        ],
      },
      {
        id: 'privacy-children',
        title: 'Children’s privacy',
        paragraphs: [
          'The website is corporate in nature and is not designed to solicit information from children. It does not include age verification. If you believe a child has sent personal information through the contact form, contact RRC so the submission can be reviewed.',
        ],
      },
      {
        id: 'privacy-indian-law',
        title: 'Applicable privacy requirements in India',
        paragraphs: [
          'The Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025 have phased commencement. The provisions applicable to RRC depend on their respective commencement dates and the company’s circumstances. This policy does not state that every provision is already in force.',
          'RRC should review this notice and its actual data practices as relevant provisions commence and when its services, providers or processing practices change.',
        ],
      },
      {
        id: 'privacy-changes',
        title: 'Changes to this Privacy Policy',
        paragraphs: [
          'We may revise this policy when the website or our data practices change, or when an update is otherwise appropriate. The current version and its “Last updated” date will be published on this page.',
        ],
      },
      {
        id: 'privacy-contact',
        title: 'Contact information and privacy requests',
        paragraphs: [
          'For privacy questions or requests, contact RRC ZYVON PRIVATE LIMITED at chourasiarrc@gmail.com. Please describe your request without including unnecessary sensitive information.',
        ],
        reviewNote: 'Verify whether a separate grievance or privacy contact, registered-office address, or other notice is required for RRC under provisions currently in force.',
      },
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    intro: 'The information on this website is published by RRC ZYVON PRIVATE LIMITED for general corporate and informational purposes.',
    sections: [
      {
        id: 'disclaimer-general',
        title: 'General information disclaimer',
        paragraphs: [
          'The website describes RRC, its leadership, areas of interest and ways to make an enquiry. It is not intended to provide a complete account of the company, its current activities or its plans.',
        ],
      },
      {
        id: 'disclaimer-accuracy',
        title: 'Accuracy and completeness',
        paragraphs: [
          'We take reasonable care when preparing website content, but it may be incomplete, outdated or contain errors. Information may change without notice. RRC does not warrant that website content is accurate, complete or current, except where a warranty cannot lawfully be excluded.',
          'Photographs and other visuals are illustrative and may not depict RRC’s actual people, premises, assets, products, services or projects.',
        ],
      },
      {
        id: 'disclaimer-advice',
        title: 'No professional or financial advice',
        paragraphs: [
          'Nothing on this website is legal, financial, tax, investment, medical or other professional advice. You should seek advice from a suitably qualified professional before acting on information relevant to your circumstances.',
          'Investor-relations references are informational only. Nothing on the website constitutes an offer or invitation to buy or sell securities or other financial products, or a recommendation to enter into an investment or transaction.',
        ],
      },
      {
        id: 'disclaimer-business',
        title: 'Business and service information',
        paragraphs: [
          'The website describes RRC as exploring opportunities across a broad range of sectors. A sector listing, image or general statement does not confirm that RRC currently operates in that sector, offers a related service or product, has completed a project, or has a confirmed presence in any market.',
          'Descriptions of ambitions, future possibilities and areas of exploration are forward-looking in nature and are subject to change. They are not guarantees of future activity or results. Any actual offering or engagement will be governed by its own terms.',
        ],
      },
      {
        id: 'disclaimer-external',
        title: 'External links and third-party content',
        paragraphs: [
          'Links to social networks and other external websites are provided for convenience. They do not imply endorsement. RRC does not control third-party content, services, availability or privacy practices and is not responsible for them, except to the extent liability cannot lawfully be excluded.',
        ],
      },
      {
        id: 'disclaimer-availability',
        title: 'Website availability',
        paragraphs: [
          'The website may be changed, interrupted or unavailable from time to time. RRC does not guarantee continuous access, compatibility with every device or browser, or that the website will be free of technical errors.',
        ],
      },
      {
        id: 'disclaimer-liability',
        title: 'Limitation of liability',
        paragraphs: [
          'To the extent permitted by applicable law, RRC is not liable for loss arising from reliance on general website information, use of the website, inability to access it or use of an external service. Nothing in this disclaimer excludes or limits liability or rights that cannot lawfully be excluded or limited.',
        ],
      },
      {
        id: 'disclaimer-changes',
        title: 'Changes to this disclaimer',
        paragraphs: [
          'RRC may update this disclaimer by publishing a revised version on this page. The “Last updated” date identifies the date of the current website text.',
        ],
      },
      {
        id: 'disclaimer-contact',
        title: 'Contact information',
        paragraphs: [
          'Questions about this disclaimer or website information may be sent to RRC ZYVON PRIVATE LIMITED at chourasiarrc@gmail.com.',
        ],
      },
    ],
  },
}

export default function LegalPage({ page }) {
  const content = legalPages[page]
  if (!content) throw new Error(`Unknown legal page: ${page}`)

  return (
    <div className="legal-page" id="page-top">
      <header className="site-container legal-page__header">
        <a href="./index.html" aria-label="RRC ZYVON PRIVATE LIMITED, home">
          <BrandMark compact />
        </a>
        <a className="legal-page__back" href="./index.html">
          <ArrowLeft aria-hidden="true" size={16} />
          Back to website
        </a>
      </header>
      <main className="legal-page__article" id="legal-content">
        <nav className="legal-page__breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="./index.html">Home</a></li>
            <li><span>Legal</span></li>
            <li aria-current="page">{content.title}</li>
          </ol>
        </nav>
        <p className="eyebrow eyebrow--gold">RRC ZYVON PRIVATE LIMITED</p>
        <h1>{content.title}</h1>
        <p className="legal-page__updated">Last updated: {updatedDate}</p>
        <p className="legal-page__intro">{content.intro}</p>
        <nav className="legal-page__contents" aria-labelledby="legal-page-contents-title">
          <h2 id="legal-page-contents-title">On this page</h2>
          <ol>
            {content.sections.map(({ id, title }) => (
              <li key={id}><a href={`#${id}`}>{title}</a></li>
            ))}
          </ol>
        </nav>
        {content.sections.map(({ id, title, paragraphs, reviewNote }) => (
          <section className="legal-page__section" id={id} key={id} aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`}>{title}</h2>
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {reviewNote && (
              <p className="legal-page__review-note">
                <strong>Company confirmation required:</strong> {reviewNote}
              </p>
            )}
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
        <a href="#page-top">
          <ArrowUp aria-hidden="true" size={14} />
          Back to top
        </a>
      </footer>
    </div>
  )
}
