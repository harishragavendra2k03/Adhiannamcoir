import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ChevronRight,
  FileText,
  Globe2,
  Lock,
  Mail,
  MapPin,
  Phone,
  Scale,
  ShieldCheck,
} from 'lucide-react'

/* ============================================================
   COMPANY DETAILS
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
    title: 'Introduction & Acceptance',
    icon: FileText,
    content: [
      `Welcome to the website of Adhi Annam Coir Comforts Pvt. Ltd. ("Company", "we", "our", or "us"). These Terms and Conditions ("Terms") govern your access to and use of our website (${COMPANY.website}) and any related services, information, or communications.`,
      `By accessing or using our website, submitting a business enquiry, or engaging with our export sales team, you confirm that you have read, understood, and agree to be bound by these Terms. If you do not agree to these Terms, please discontinue use of this website immediately.`,
      `These Terms apply to all visitors, prospective buyers, importers, distributors, and business partners who interact with our website or enter into any commercial arrangement with us.`,
    ],
  },
  {
    id: 'use-of-website',
    title: 'Use of This Website',
    icon: Globe2,
    content: [
      `Our website is provided for informational and B2B trade enquiry purposes only. You may use this website to:`,
      `• Browse and learn about our product range, manufacturing capabilities, and export services`,
      `• Submit quotation or enquiry requests for genuine business purposes`,
      `• Access contact details and arrange business communication`,
      `• You must not use this website for any unlawful purpose or in any manner that could damage, disable, or impair the website.`,
      `• You must not attempt to gain unauthorised access to any part of the website or its underlying systems.`,
      `• You must not reproduce, copy, or redistribute any content from this website without our express written permission.`,
    ],
  },
  {
    id: 'product-information',
    title: 'Product Information & Accuracy',
    icon: ShieldCheck,
    content: [
      `We make every effort to ensure that product descriptions, specifications, and images on our website are accurate and up to date. However, we reserve the right to modify product specifications, materials, and availability without prior notice.`,
      `All product images are for illustrative purposes. Actual product dimensions, shades, and finishes may vary slightly depending on the specific product batch, raw material sourcing, and customisation requirements.`,
      `Technical specifications and certifications mentioned on this website refer to our standard manufacturing capabilities. Custom orders may carry different specifications as agreed separately in writing between the parties.`,
      `Product availability and minimum order quantities (MOQ) are subject to production schedules and should be confirmed directly with our export desk before placing a formal order.`,
    ],
  },
  {
    id: 'enquiries-quotations',
    title: 'Enquiries, Quotations & Orders',
    icon: FileText,
    content: [
      `Submitting an enquiry or quotation request through our website does not constitute a binding purchase order or contract. All enquiries are responded to on a best-efforts basis within 24 business hours by our Pollachi export team.`,
      `Any quotation issued by Adhi Annam Coir Comforts Pvt. Ltd. is valid for the period specified in the quotation document. Prices are subject to change without notice for enquiries that have not been confirmed by a formal purchase order.`,
      `A binding commercial agreement is only formed when both parties execute a written Sales Contract, Proforma Invoice (PI), or Purchase Order that has been acknowledged in writing by both parties.`,
      `We reserve the right to decline any enquiry or order at our sole discretion, without being required to provide a reason.`,
    ],
  },
  {
    id: 'pricing-payment',
    title: 'Pricing & Payment Terms',
    icon: Scale,
    content: [
      `All prices quoted by our export desk are in the currency specified in the respective quotation document (typically USD, EUR, or INR) and are subject to applicable taxes, duties, and freight charges unless otherwise stated.`,
      `Standard payment terms for international export orders are as agreed in the Sales Contract or Proforma Invoice. Typical arrangements may include advance payment, Letter of Credit (LC), or other mechanisms as mutually agreed.`,
      `We do not process payments directly through this website. All financial transactions occur through formal banking channels as described in the trade documentation.`,
      `Late payments or non-payment on confirmed orders may result in cancellation of the order and may attract applicable interest charges as per the agreed commercial terms.`,
    ],
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property',
    icon: Lock,
    content: [
      `All content on this website — including but not limited to text, photographs, product descriptions, logos, graphics, and design elements — is the exclusive intellectual property of Adhi Annam Coir Comforts Pvt. Ltd. or its licensed content providers.`,
      `You may not reproduce, republish, distribute, modify, or create derivative works from any content on this website without obtaining prior written permission from us.`,
      `The Adhi Annam Coir Comforts brand name, logo, and associated marks are proprietary identifiers of the Company and may not be used in any form without express written authorisation.`,
      `Permitted use: You may share links to our website and reference our company name in legitimate business communication.`,
    ],
  },
  {
    id: 'disclaimers',
    title: 'Disclaimers & Limitation of Liability',
    icon: ShieldCheck,
    content: [
      `Our website and its content are provided on an "as is" and "as available" basis. We make no warranties, express or implied, regarding the accuracy, completeness, reliability, or fitness for a particular purpose of any information on this website.`,
      `To the maximum extent permitted by applicable law, Adhi Annam Coir Comforts Pvt. Ltd. shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of or reliance on this website or its content.`,
      `We do not guarantee that this website will be error-free, uninterrupted, or free from viruses or other harmful components. You are responsible for ensuring appropriate security measures on your own device.`,
      `Any trade decisions made based on information from this website are made at your own risk. We strongly recommend confirming all commercial details directly with our export team in writing before committing to any transaction.`,
    ],
  },
  {
    id: 'third-party-links',
    title: 'Third-Party Links',
    icon: Globe2,
    content: [
      `Our website may contain links to third-party websites, including logistics partners, trade bodies, certification authorities, and social media platforms. These links are provided for convenience only.`,
      `We do not endorse, control, or take responsibility for the content, accuracy, or privacy practices of any third-party websites. Accessing such links is at your own risk.`,
      `Third-party services embedded in our website (such as Google Maps) are subject to their own terms of service and privacy policies.`,
    ],
  },
  {
    id: 'export-compliance',
    title: 'Export Compliance',
    icon: ShieldCheck,
    content: [
      `Adhi Annam Coir Comforts Pvt. Ltd. conducts all international trade in compliance with applicable Indian export regulations, including those governed by the Directorate General of Foreign Trade (DGFT) and other relevant authorities.`,
      `Our coir packaging products are ISPM-15 exempt by nature. However, you are responsible for ensuring compliance with the import regulations of your destination country. We will provide standard export documentation (CoO, packing list, bill of lading) as agreed in the trade contract.`,
      `We do not export to sanctioned countries or entities. All buyers are expected to comply with applicable international trade laws and sanctions.`,
    ],
  },
  {
    id: 'governing-law',
    title: 'Governing Law & Jurisdiction',
    icon: Scale,
    content: [
      `These Terms and Conditions are governed by and construed in accordance with the laws of India, including the Indian Contract Act, 1872, and other applicable statutes.`,
      `Any dispute, controversy, or claim arising out of or relating to these Terms or any commercial transaction with our Company shall be subject to the exclusive jurisdiction of the courts located in Coimbatore, Tamil Nadu, India.`,
      `For international disputes arising from export contracts, the parties may mutually agree to refer the matter to arbitration under the rules of an agreed arbitral institution, in a mutually agreed neutral venue.`,
    ],
  },
  {
    id: 'changes-to-terms',
    title: 'Changes to These Terms',
    icon: FileText,
    content: [
      `We reserve the right to update or modify these Terms and Conditions at any time. Changes will take effect immediately upon publication on this page, with the "Last Updated" date revised accordingly.`,
      `Your continued use of this website following any changes constitutes your acceptance of the updated Terms. We encourage you to review this page periodically, particularly before initiating a new business transaction.`,
    ],
  },
  {
    id: 'contact',
    title: 'Contact Us',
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

      {section.content && (
        <div className="space-y-3">
          {section.content.map((para, i) => (
            <p key={i} className="text-sm leading-7 text-[#5E5B53] sm:text-base">
              {para}
            </p>
          ))}
        </div>
      )}

      {section.isContact && (
        <div className="space-y-4">
          <p className="text-sm leading-7 text-[#5E5B53] sm:text-base">
            For any questions about these Terms and Conditions, or to discuss a commercial
            arrangement, please reach out to us:
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E4D6C2] bg-[#FAF6F0] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A95332] mb-1">Company</p>
              <p className="text-sm font-medium text-[#292824]">{COMPANY.name}</p>
            </div>

            <div className="rounded-xl border border-[#E4D6C2] bg-[#FAF6F0] p-4 flex items-start gap-3">
              <MapPin size={16} className="text-[#A95332] shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A95332] mb-1">Address</p>
                <p className="text-sm font-medium text-[#292824] leading-relaxed">{COMPANY.address}</p>
              </div>
            </div>

            <div className="rounded-xl border border-[#E4D6C2] bg-[#FAF6F0] p-4 flex items-center gap-3">
              <Mail size={16} className="text-[#A95332] shrink-0" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A95332] mb-1">Email</p>
                <a href={`mailto:${COMPANY.email}`} className="text-sm font-medium text-[#292824] hover:text-[#A95332] transition-colors">
                  {COMPANY.email}
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-[#E4D6C2] bg-[#FAF6F0] p-4 flex items-center gap-3">
              <Phone size={16} className="text-[#A95332] shrink-0" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A95332] mb-1">Phone</p>
                <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`} className="text-sm font-medium text-[#292824] hover:text-[#A95332] transition-colors">
                  {COMPANY.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}

/* ============================================================
   TABLE OF CONTENTS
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
              <ChevronRight size={13} className="text-[#D3B58B] group-hover:translate-x-0.5 transition-transform shrink-0" />
              <span>{s.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </motion.div>
  )
}

/* ============================================================
   MAIN PAGE
   ============================================================ */
export default function TermsAndConditions() {
  const pref = useReducedMotion()

  return (
    <main className="overflow-hidden bg-[#F5EFE5] text-[#292824]">
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-[#292824] pb-16 pt-32 text-white sm:pb-20 sm:pt-36">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(169,83,50,0.25),transparent_60%)]"
        />

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Breadcrumb */}
          <motion.nav aria-label="Breadcrumb" {...fadeUp(pref)} className="mb-6 flex items-center gap-2 text-xs text-white/60">
            <Link to="/" className="hover:text-[#D3B58B] transition-colors">Home</Link>
            <ChevronRight size={13} className="text-white/40" />
            <span className="text-white/90 font-medium">Terms &amp; Conditions</span>
          </motion.nav>

          {/* Badge */}
          <motion.div {...fadeUp(pref, 0.05)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D3B58B]/30 bg-[#D3B58B]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#D3B58B]">
              <Scale size={12} />
              Legal Terms &amp; Website Use
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            {...fadeUp(pref, 0.1)}
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="mt-4 text-4xl leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            Terms &amp; Conditions
          </motion.h1>

          {/* Intro */}
          <motion.p {...fadeUp(pref, 0.15)} className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            These Terms govern the use of our website and your business interactions with Adhi Annam Coir Comforts Pvt. Ltd. Please read them carefully before proceeding.
          </motion.p>

          {/* Meta */}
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

              <motion.div {...fadeUp(pref, 0.15)}>
                <Link
                  to="/"
                  className="group flex items-center gap-3 rounded-2xl border border-[#E4D6C2] bg-white px-5 py-4 text-sm font-semibold text-[#292824] shadow-sm transition-all hover:border-[#A95332] hover:shadow-md"
                >
                  <ArrowLeft size={16} className="text-[#A95332] transition-transform group-hover:-translate-x-0.5" />
                  Back to Home
                </Link>
              </motion.div>

              <motion.div {...fadeUp(pref, 0.2)}>
                <Link
                  to="/privacy-policy"
                  className="group flex items-center justify-between rounded-2xl border border-[#E4D6C2] bg-white px-5 py-4 text-sm font-semibold text-[#292824] shadow-sm transition-all hover:border-[#A95332] hover:shadow-md"
                >
                  <span>Privacy Policy</span>
                  <ChevronRight size={15} className="text-[#A95332] transition-transform group-hover:translate-x-0.5" />
                </Link>
              </motion.div>

              <motion.div {...fadeUp(pref, 0.25)}>
                <Link
                  to="/contact"
                  className="group flex items-center justify-between rounded-2xl border border-[#E4D6C2] bg-[#A95332] px-5 py-4 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#8C4024]"
                >
                  <span>Contact Export Desk</span>
                  <Mail size={15} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            </aside>

            {/* ── SECTIONS ── */}
            <div className="space-y-6">
              {sections.map((section, index) => (
                <PolicySection key={section.id} section={section} pref={pref} index={index} />
              ))}

              <motion.p
                {...fadeUp(pref, sections.length * 0.04 + 0.05)}
                className="text-xs text-center text-[#5E5B53] leading-relaxed pt-2 pb-4"
              >
                These Terms were last reviewed on{' '}
                <strong className="text-[#292824]">{LAST_UPDATED}</strong>. For any
                questions, contact us at{' '}
                <a href={`mailto:${COMPANY.email}`} className="text-[#A95332] hover:underline">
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
