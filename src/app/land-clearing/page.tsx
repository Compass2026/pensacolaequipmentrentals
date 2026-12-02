import { Metadata } from "next";
import Image from "next/image";
import { BUSINESS_INFO } from "@/data/business";
import { QuoteSection } from "@/components/QuoteSection";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Phone, ArrowRight, TreePine, Tractor, Shovel, Ruler, ClipboardCheck, Users, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "Land Clearing in Pensacola, FL",
  alternates: { canonical: "/land-clearing/" },
  description: "Land clearing in Pensacola, FL: brush removal, lot and site prep, stump excavation and rough grading by a local father-and-son crew. Free on-site estimates.",
};

const SERVICES = [
  {
    icon: TreePine,
    title: "Brush & vegetation removal",
    description: "Clearing thick underbrush, palmettos, vines and overgrown vegetation to reclaim your property lines.",
  },
  {
    icon: Tractor,
    title: "Lot & site preparation",
    description: "Clearing trees and debris to prepare residential building lots, driveways, sheds and commercial sites.",
  },
  {
    icon: Shovel,
    title: "Stump & root excavation",
    description: "Bobcat excavators with hydraulic thumbs pull large stumps, heavy roots and buried debris.",
  },
  {
    icon: Ruler,
    title: "Yard leveling & rough grading",
    description: "Grading uneven terrain, spreading topsoil and eliminating drainage low spots.",
  },
];

const PROMISES = [
  { icon: ClipboardCheck, title: "Free on-site estimates", text: "We walk the property with you and quote the job up front." },
  { icon: Users, title: "Owner-operated crew", text: "The same father-and-son team that maintains our fleet runs your job." },
  { icon: Truck, title: "Our own equipment", text: "No subcontracting — we bring our own excavators and track loaders." },
];

const LAND_CLEARING_FAQS: FaqItem[] = [
  {
    question: "What land clearing services do you offer in Pensacola?",
    answer: "We handle brush and vegetation removal, lot and site preparation, stump and root excavation, and yard leveling and rough grading. That covers everything from reclaiming an overgrown property line to getting a residential lot, driveway, shed pad or commercial site ready to build.",
  },
  {
    question: "Do you clear land outside Pensacola?",
    answer: "Yes. Our crew clears land across Pensacola, Gulf Breeze, Milton, Navarre and the surrounding Florida Panhandle areas.",
  },
  {
    question: "How do I get a land clearing estimate?",
    answer: `Call or text ${BUSINESS_INFO.phone}, or use the estimate form on this page. Tell us about your acreage, tree density and location. Estimates are free: we walk the property with you and quote the job up front.`,
  },
  {
    question: "Who does the clearing work?",
    answer: "Pensacola Equipment Rentals is family-owned. The same father-and-son team that maintains our rental fleet runs your land clearing job.",
  },
  {
    question: "Do you use subcontractors?",
    answer: "No. We bring our own excavators and track loaders, the same well-kept machines we rent out every day. Our Bobcat excavators with hydraulic thumbs pull large stumps, heavy roots and buried debris.",
  },
  {
    question: "How big a job can you take on?",
    answer: "From a single overgrown backyard to multi-acre lots. Tell us the acreage and what is growing on it, and we will quote the job after walking the property.",
  },
  {
    question: "Can I rent the equipment and clear the land myself?",
    answer: "Yes. We rent to both contractors and homeowners, including mini excavators, skid steers and dump trailers. Browse the rental fleet on our equipment page, or call and we will help you pick the right machine.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: LAND_CLEARING_FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function LandClearingPage() {
  return (
    <>
      <PageHero
        eyebrow="Full-service land & brush clearing"
        title={
          <>
            Professional land clearing in <span className="text-sun">Pensacola.</span>
          </>
        }
        description="Land clearing in Pensacola without running the machines yourself: our father-and-son crew handles brush removal, tree clearing, stump digging and lot prep, with free on-site estimates."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Land Clearing" }]}
        image={{
          src: "/images/equipment/bobcat-e26-mini-excavator.png",
          alt: "Bobcat mini excavator used for land clearing in Pensacola",
        }}
      >
        <a href="#quote-section" className="btn-primary">
          Get a free estimate
          <ArrowRight className="h-4 w-4" />
        </a>
        <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="btn-outline-light">
          <Phone className="h-4 w-4" />
          {BUSINESS_INFO.phone}
        </a>
      </PageHero>

      {/* Services */}
      <section className="bg-white py-24 lg:py-32">
        <div className="container space-y-16">
          <SectionHeading
            eyebrow="What we do"
            title="Complete property clearing, start to finish."
            description="From a single overgrown backyard to multi-acre lots, we handle the heavy work so you don't have to."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, idx) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={idx * 90}>
                  <div className="group h-full rounded-[28px] border border-gray-200 bg-white p-8 shadow-card transition duration-500 hover:-translate-y-1 hover:border-brand-red/30 hover:shadow-lift">
                    <span className="font-heading text-sm font-bold text-gray-300">0{idx + 1}</span>
                    <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-red/10 text-brand-red transition group-hover:bg-brand-red group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 font-heading text-xl font-bold text-brand-black">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-500">{s.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Proof / photo band */}
      <section className="bg-slate-50 py-24 lg:py-32">
        <div className="container">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <Reveal className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[28px] shadow-lift">
                <Image
                  src="/images/site/bobcat-e26-and-t66-land-clearing.jpg"
                  alt="Mini excavator and track loader clearing a lot near Pensacola"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-[28px] shadow-lift">
                <Image
                  src="/images/site/bobcat-t66-grading-red-clay.jpg"
                  alt="Track loader grading cleared land in Pensacola"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <div className="space-y-10">
              <SectionHeading
                eyebrow="Why hire us"
                title={
                  <>
                    Local crew. <span className="text-brand-blue">Our own iron.</span>
                  </>
                }
                description="We clear land across Pensacola, Gulf Breeze, Milton and Navarre with the same well-kept machines we rent out every day."
              />
              <div className="space-y-4">
                {PROMISES.map((p, idx) => {
                  const Icon = p.icon;
                  return (
                    <Reveal key={p.title} delay={idx * 90}>
                      <div className="flex items-start gap-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-card">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-blue/[0.07] text-brand-blue">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-heading font-bold text-brand-black">{p.title}</h3>
                          <p className="mt-1 text-sm text-gray-500">{p.text}</p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuoteSection
        eyebrow="Free on-site quotes"
        title="Request a land clearing estimate."
        description="Tell us about your acreage, tree density and location in Pensacola or the surrounding towns."
        preselectedEquipment="Land Clearing Service"
      />

      <FaqAccordion
        faqs={LAND_CLEARING_FAQS}
        title="Land clearing questions"
        subtitle="What Pensacola property owners ask before we clear a lot."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
    </>
  );
}
