import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ChevronRight,
  FileText,
  Lock,
  Mail,
  MapPin,
  Phone,
  Shield,
  ShieldCheck,
} from 'lucide-react'

/* ============================================================
   COMPANY DETAILS — update these when finalized
   ============================================================ */
const COMPANY = {
  name: 'Adhi Annam Coir Comforts Pvt. Ltd.',
  address: '2/154-1, Unjavelampatti Udumalai Road, Pollachi, Coimbatore – 642003, Tamil Nadu, India',
  email: 'hello@adhiannamcoir.com',
  phone: '+91 95662 94433',
  website: 'www.adhiannamcoir.com',
}

const LAST_UPDATED = 'November 20, 2026'

/* ============================================================
   SECTION DATA
   ============================================================ */
const sections = [
  {
    id: 'introduction',
    title: 'Introduction',
    icon: FileText,
    content: [
      `Adhi Annam Coir Comforts Pvt. Ltd. ("we", "our", or "us") is committed to protecting the privacy and confidentiality of information provided by visitors to our website and businesses that engage with us for trade enquiries.`,
      `This Privacy Policy explains what information we collect when you visit our website (${COMPANY.website}), how we use it, and your rights regarding that information.`,
      `By using our website or submitting an enquiry, you agree to the practices described in this policy. If you do not agree, please discontinue use of our website.`,
    ],
  },
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    icon: Shield,
    subsections: [
      {
        heading: 'Personal Information You Provide',
        body: [
          `When you contact us through our enquiry or quotation forms, we may collect:`,
          `• Your full name and business designation`,
          `• Company or organisation name`,
          `• Business email address`,
          `• Phone or WhatsApp contact number`,
          `• Details of products or services you are enquiring about`,
          `• Volume or specification requirements shared in your message`,
          `We collect this information solely to respond to your business enquiry, provide product quotations, and facilitate trade communication.`,
        ],
      },
      {
        heading: 'Information Collected Automatically',
        body: [
          `When you visit our website, our hosting infrastructure may collect limited technical data including:`,
          `• Your browser type and version`,
          `• The pages you visit on our website`,
          `• The date and time of your visit`,
          `• Your approximate geographic region (based on IP address)`,
          `This data is used only for diagnosing technical issues and understanding general website usage patterns. We do not use this data to personally identify you.`,
        ],
      },
    ],
  },
  {
    id: 'how-we-use',
    title: 'How We Use Your Information',
    icon: ShieldCheck,
    content: [
      `We use the information you provide exclusively for the following purposes:`,
      `• To respond to your product enquiries, quotation requests, and business questions`,
      `• To share relevant product specifications, pricing information, and export documentation`,
      `• To facilitate communication with our manufacturing and export team in Pollachi`,
      `• To maintain a record of business correspondence for follow-up`,
      `• To improve our website content and user experience`,
      `We do not use your information for unsolicited marketing communications or share it with unrelated third parties.`,
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies and Tracking Technologies',
    icon: Lock,
    content: [
      `Our website may use essential cookies — small text files stored on your device — to ensure the website functions correctly. These cookies do not track your personal behaviour across other websites.`,
      `We do not currently use advertising cookies, retargeting pixels, or cross-site tracking technologies.`,
      `You may configure your browser settings to refuse cookies. Please note that some parts of the website may not function correctly if cookies are disabled.`,
    ],
  },
  {
    id: 'information-sharing',
    title: 'Information Sharing and Disclosure',
    icon: Shield,
    content: [
      `We do not sell, rent, or trade your personal information to any third party.`,
      `We may share your information only in the following limited circumstances:`,
      `• With our internal sales and export team to respond to your enquiry`,
      `• With logistics or shipping partners, only when you have confirmed a business order and sharing is necessary to fulfil it`,
      `• When required by applicable Indian law, court order, or government authority`,
      `All parties with whom we share information are required to treat it with the same standard of confidentiality.`,
    ],
  },
  {
    id: 'data-security',
    title: 'Data Security',
    icon: ShieldCheck,
    content: [
      `We take reasonable and appropriate technical and organisational measures to protect your information from unauthorised access, loss, misuse, or alteration.`,
      `Our website is served over HTTPS to encrypt data in transit between your browser and our server.`,
      `While we strive to protect your information, no method of transmission over the internet is completely secure. We encourage you to use secure networks when submitting sensitive business information.`,
    ],
  },
  {
    id: 'data-retention',
    title: 'Data Retention',
    icon: FileText,
    content: [
      `We retain enquiry and contact form submissions for a reasonable period to follow up on business correspondence and maintain transaction records, as required under applicable Indian commercial and tax regulations.`,
      `Once your data is no longer needed for these purposes, it will be securely deleted or anonymised.`,
      `You may request deletion of your personal information at any time by contacting us at the details provided below.`,
    ],
  },
  {
    id: 'third-party-links',
    title: 'Third-Party Links and Services',
    icon: Lock,
    content: [
      `Our website may contain links to external websites, including logistics partners, trade associations, or social media platforms. These third-party sites operate independently and have their own privacy policies.`,
      `We are not responsible for the content, privacy practices, or security of any external websites linked from our website. We encourage you to review their privacy policies before sharing any personal information.`,
      `Our website may embed third-party tools such as Google Maps for location services. These services may collect usage data as described in their respective privacy policies.`,
    ],
  },
  {
    id: 'user-rights',
    title: 'Your Privacy Rights',
    icon: ShieldCheck,
    content: [
      `As a user of our website and as a business enquirer, you have the following rights with respect to your personal information:`,
      `• Right to Access: You may request a copy of the personal information we hold about you.`,
      `• Right to Correction: You may request that we correct inaccurate or incomplete information.`,
      `• Right to Deletion: You may request that we delete your personal information, subject to legal retention requirements.`,
      `• Right to Withdraw Consent: Where you have provided consent for us to contact you, you may withdraw it at any time.`,
      `• Right to Lodge a Complaint: You may raise a complaint with the relevant data protection authority in India if you believe your rights have been violated.`,
      `To exercise any of these rights, please contact us using the details in the Contact Information section below.`,
    ],
  },
  {
    id: 'childrens-privacy',
    title: "Children's Privacy",
    icon: Shield,
    content: [
      `Our website and business services are intended exclusively for business-to-business (B2B) trade enquiries and are directed at business professionals and adults.`,
      `We do not knowingly collect personal information from individuals under the age of 18. If you believe a child has submitted personal information through our website, please contact us immediately and we will delete it promptly.`,
    ],
  },
  {
    id: 'policy-changes',
    title: 'Changes to This Privacy Policy',
    icon: FileText,
    content: [
      `We may update this Privacy Policy from time to time to reflect changes in our practices, applicable law, or website functionality.`,
      `Any material changes will be reflected on this page with a revised "Last Updated" date at the top. We encourage you to review this page periodically.`,
      `Continued use of our website following a policy update constitutes your acceptance of the revised policy.`,
    ],
  },
  {
    id: 'contact',
    title: 'Contact Information',
    icon: Mail,
    isContact: true,
  },
]

/* ============================================================
   ANIMATION HELPERS
   ============================================================ */
const fadeUp = (pref, delay = 0) => ({
  initial: pref ? false : { opacity: 0, y: 20 },
  whileInView: pref ? undefined : { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
})

/* ============================================================
   SECTION COMPONENT
   ============================================================ */
function PolicySection({ section, pref, index }) {
  const Icon = section.icon

  return (
    <motion.div
      {...fadeUp(pref, index * 0.04)}
      id={section.id}
      className="scroll-mt-28 rounded-2xl border border-[#E4D6C2] bg-white p-7 shadow-sm sm:p-9"
    >
      {/* Section header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A95332] text-white">
          <Icon size={19} />
        </div>
        <h2
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          className="text-xl font-semibold text-[#292824] sm:text-2xl"
        >
          {section.title}
        </h2>
      </div>

      {/* Top-level content (flat paragraphs) */}
      {section.content && (
        <div className="space-y-3">
          {section.content.map((para, i) => (
            <p key={i} className="text-sm leading-7 text-[#5E5B53] sm:text-base">
              {para}
            </p>
          ))}
        </div>
      )}

      {/* Subsections */}
      {section.subsections && (
        <div className="space-y-6">
          {section.subsections.map((sub, si) => (
            <div key={si}>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#292824] mb-3">
                {sub.heading}
              </h3>
              <div className="space-y-2">
                {sub.body.map((para, pi) => (
                  <p key={pi} className="text-sm leading-7 text-[#5E5B53] sm:text-base">
                    {para}
                  </p>
                ))}
              </div>
              {si < section.subsections.length - 1 && (
                <hr className="mt-5 border-[#E4D6C2]" />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Contact section special layout */}
      {section.isContact && (
        <div className="space-y-4">
          <p className="text-sm leading-7 text-[#5E5B53] sm:text-base">
            If you have any questions, concerns, or requests regarding this Privacy Policy or the
            handling of your personal information, please reach out to us through any of the
            following channels:
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {/* Company name */}
            <div className="rounded-xl border border-[#E4D6C2] bg-[#FAF6F0] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A95332] mb-1">
                Company
              </p>
              <p className="text-sm font-medium text-[#292824]">{COMPANY.name}</p>
            </div>

            {/* Address */}
            <div className="rounded-xl border border-[#E4D6C2] bg-[#FAF6F0] p-4 flex items-start gap-3">
              <MapPin size={16} className="text-[#A95332] shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A95332] mb-1">
                  Address
                </p>
                <p className="text-sm font-medium text-[#292824] leading-relaxed">
                  {COMPANY.address}
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="rounded-xl border border-[#E4D6C2] bg-[#FAF6F0] p-4 flex items-center gap-3">
              <Mail size={16} className="text-[#A95332] shrink-0" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A95332] mb-1">
                  Email
                </p>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-sm font-medium text-[#292824] hover:text-[#A95332] transition-colors"
                >
                  {COMPANY.email}
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="rounded-xl border border-[#E4D6C2] bg-[#FAF6F0] p-4 flex items-center gap-3">
              <Phone size={16} className="text-[#A95332] shrink-0" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A95332] mb-1">
                  Phone
                </p>
                <a
                  href={`tel:${COMPANY.phone.replace(/\s/g, '')}`}
                  className="text-sm font-medium text-[#292824] hover:text-[#A95332] transition-colors"
                >
                  {COMPANY.phone}
                </a>
              </div>
            </div>
          </div>

          <p className="text-xs text-[#5E5B53] leading-relaxed mt-4">
            We will endeavour to respond to all privacy-related requests within{' '}
            <strong className="text-[#292824]">30 business days</strong> of receipt.
          </p>
        </div>
      )}
    </motion.div>
  )
}

/* ============================================================
   QUICK-JUMP TABLE OF CONTENTS
   ============================================================ */
function TableOfContents({ pref }) {
  return (
    <motion.div
      {...fadeUp(pref, 0.1)}
      className="rounded-2xl border border-[#E4D6C2] bg-[#FAF6F0] p-6 sm:p-7"
    >
      <h2
        style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
        className="text-base font-semibold text-[#292824] mb-4"
      >
        Table of Contents
      </h2>
      <ol className="space-y-2">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="group flex items-center gap-2 text-sm text-[#5E5B53] hover:text-[#A95332] transition-colors"
            >
              <span className="text-[11px] font-bold text-[#D3B58B] w-5 shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <ChevronRight
                size={13}
                className="text-[#D3B58B] group-hover:translate-x-0.5 transition-transform shrink-0"
              />
              <span>{s.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </motion.div>
  )
}

/* ============================================================
   MAIN PAGE COMPONENT
   ============================================================ */
export default function PrivacyPolicy() {
  const pref = useReducedMotion()

  return (
    <main className="overflow-hidden bg-[#F5EFE5] text-[#292824]">
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-[#292824] pb-16 pt-32 text-white sm:pb-20 sm:pt-36">
        {/* Subtle radial accent */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(169,83,50,0.25),transparent_60%)]"
        />

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Breadcrumb */}
          <motion.nav
            aria-label="Breadcrumb"
            {...fadeUp(pref)}
            className="mb-6 flex items-center gap-2 text-xs text-white/60"
          >
            <Link to="/" className="hover:text-[#D3B58B] transition-colors">
              Home
            </Link>
            <ChevronRight size={13} className="text-white/40" />
            <span className="text-white/90 font-medium">Privacy Policy</span>
          </motion.nav>

          {/* Badge */}
          <motion.div {...fadeUp(pref, 0.05)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D3B58B]/30 bg-[#D3B58B]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#D3B58B]">
              <Lock size={12} />
              Data Protection &amp; Privacy
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            {...fadeUp(pref, 0.1)}
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="mt-4 text-4xl leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            Privacy Policy
          </motion.h1>

          {/* Intro */}
          <motion.p
            {...fadeUp(pref, 0.15)}
            className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            This policy explains how Adhi Annam Coir Comforts Pvt. Ltd. collects, uses, and
            protects the information you share with us.
          </motion.p>

          {/* Meta strip */}
          <motion.div
            {...fadeUp(pref, 0.2)}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs text-white/60"
          >
            <FileText size={13} />
            <span>Last Updated: {LAST_UPDATED}</span>
          </motion.div>
        </div>
      </section>

      {/* ── BODY ─────────────────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:items-start lg:gap-12">
            {/* ── SIDEBAR ── */}
            <aside className="lg:sticky lg:top-28 space-y-5">
              <TableOfContents pref={pref} />

              {/* Back to home card */}
              <motion.div {...fadeUp(pref, 0.15)}>
                <Link
                  to="/"
                  className="group flex items-center gap-3 rounded-2xl border border-[#E4D6C2] bg-white px-5 py-4 text-sm font-semibold text-[#292824] shadow-sm transition-all hover:border-[#A95332] hover:shadow-md"
                >
                  <ArrowLeft
                    size={16}
                    className="text-[#A95332] transition-transform group-hover:-translate-x-0.5"
                  />
                  Back to Home
                </Link>
              </motion.div>

              {/* Contact shortcut */}
              <motion.div {...fadeUp(pref, 0.2)}>
                <Link
                  to="/contact"
                  className="group flex items-center justify-between rounded-2xl border border-[#E4D6C2] bg-[#A95332] px-5 py-4 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#8C4024]"
                >
                  <span>Privacy Enquiry</span>
                  <Mail size={15} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            </aside>

            {/* ── SECTIONS ── */}
            <div className="space-y-6">
              {sections.map((section, index) => (
                <PolicySection
                  key={section.id}
                  section={section}
                  pref={pref}
                  index={index}
                />
              ))}

              {/* Footer note */}
              <motion.p
                {...fadeUp(pref, sections.length * 0.04 + 0.05)}
                className="text-xs text-center text-[#5E5B53] leading-relaxed pt-2 pb-4"
              >
                This Privacy Policy was last reviewed and updated on{' '}
                <strong className="text-[#292824]">{LAST_UPDATED}</strong>. For any
                privacy-related concerns, please contact us at{' '}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-[#A95332] hover:underline"
                >
                  {COMPANY.email}
                </a>
                .
              </motion.p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
