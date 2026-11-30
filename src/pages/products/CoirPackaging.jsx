import { FileCheck, CheckCircle } from 'lucide-react'
import CategoryTemplate from './CategoryTemplate'
import { getCategoryBySlug } from '../../data/productsData'

export default function CoirPackaging() {
  const category = getCategoryBySlug('coir-packaging')

  const ispm15Banner = (
    <section className="bg-[#292824] py-8 text-white border-b border-[#D3B58B]/30">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-2xl bg-[#A95332]/15 border border-[#D3B58B]/40 p-6 backdrop-blur-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#A95332] text-white">
              <FileCheck size={26} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#D3B58B] px-2.5 py-0.5 text-[10px] font-bold text-[#292824]">
                  GLOBAL EXPORT ADVANTAGE
                </span>
                <span className="text-xs text-[#F5EFE5]/80">Customs Clearance Compliant</span>
              </div>
              <h3
                style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                className="mt-1 text-2xl text-white font-bold"
              >
                100% ISPM-15 Exempt Packaging
              </h3>
              <p className="mt-1 max-w-2xl text-xs sm:text-sm text-[#F5EFE5]/85 leading-relaxed">
                Unlike raw timber and wooden crating, our engineered coconut coir packaging solutions are exempt from
                stringent ISPM-15 heat treatment and methyl bromide fumigation regulations. Ship globally to the USA,
                EU, Australia, and Asia without quarantine delays or chemical treatment documentation.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-col gap-2 text-xs">
            <div className="flex items-center gap-2">
              <CheckCircle size={15} className="text-[#D3B58B]" />
              <span>Zero Quarantine Delays</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={15} className="text-[#D3B58B]" />
              <span>No Methyl Bromide Fumigation</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={15} className="text-[#D3B58B]" />
              <span>Accepted at All Global Ports</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )

  return <CategoryTemplate category={category} customBanner={ispm15Banner} />
}
