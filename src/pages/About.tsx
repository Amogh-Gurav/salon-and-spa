import { motion } from "framer-motion"
import { Award, ShieldCheck, Leaf, Heart, Sparkles } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { PageHero } from "@/components/shared/PageHero"
import { SEO } from "@/components/shared/SEO"
import { CTABanner } from "@/components/shared/CTABanner"

const pillars = [
  {
    icon: Heart,
    title: "Unhurried Craft",
    text: "No appointment is squeezed to fit a schedule. Every chair is booked with enough time to actually listen, adjust, and get it right the first time.",
  },
  {
    icon: ShieldCheck,
    title: "Visible Hygiene",
    text: "Sterilised tools, sealed single-use items, and a space that's cleaned throughout the day — standards you can see for yourself, not just take our word for.",
  },
  {
    icon: Leaf,
    title: "Considered Products",
    text: "We work only with dermatologically-tested, premium product lines suited to Mumbai's climate — never whatever happens to be cheapest that week.",
  },
]

const team = [
  {
    name: "Reema Kapoor",
    role: "Founder & Creative Director",
    bio: "12 years across Mumbai's top salons before opening Monsoon in 2014. Leads bridal consultations personally.",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Aarav Mehta",
    role: "Senior Hair Stylist",
    bio: "Specialist in precision cutting and colour correction, trained in Delhi and Mumbai under two award-winning colourists.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Sana Iyer",
    role: "Bridal Makeup Artist",
    bio: "Over 300 brides styled since 2017. Known for natural, long-wear looks that photograph beautifully in Mumbai humidity.",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Devika Shetty",
    role: "Skin & Spa Therapist",
    bio: "Certified in advanced facial therapy and therapeutic massage, with a focus on treatments tailored to sensitive, city-stressed skin.",
    img: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=600&auto=format&fit=crop",
  },
]

const certifications = [
  "Certified Advanced Colour Specialist — L'Oréal Professionnel Academy",
  "Bridal Makeup Certification — Lakmé Academy",
  "Advanced Facial Therapy Certification",
  "Registered Trade Establishment, Andheri West",
]

const brands = ["L'Oréal Professionnel", "Kérastase", "Dermalogica", "MAC Cosmetics", "O3+", "Wella"]

const hygieneStandards = [
  "Every tool sterilised in a UV cabinet between clients — no exceptions.",
  "Sealed, single-use items for waxing, threading, and nail services.",
  "Fresh towels and gown per appointment, laundered on-site.",
  "Surfaces and stations wiped down between every single client, not just at closing.",
  "Air-purified treatment rooms for facials and spa services.",
]

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        description="Meet the team behind Monsoon Salon & Spa in Andheri West, Mumbai — our story, values, and commitment to hygienic, unhurried beauty care."
        path="/about"
      />
      <PageHero
        eyebrow="Our Story"
        title="Beauty rituals, done properly."
        subtext="Monsoon Salon & Spa was built on one idea: that looking after yourself shouldn't feel rushed, transactional, or like an afterthought."
        image="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1800&auto=format&fit=crop"
        imageAlt="Interior of Monsoon Salon & Spa, Andheri West"
        breadcrumbLabel="About"
      />

      {/* Origin story */}
      <section className="section-padding bg-background">
        <Container>
          <div className="grid md:grid-cols-12 gap-10 md:gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              className="md:col-span-5 order-2 md:order-1"
            >
              <div className="rounded-lg overflow-hidden aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1470259078422-826894b933aa?q=80&w=900&auto=format&fit=crop"
                  alt="Founder Reema Kapoor at work in the salon"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
              className="md:col-span-7 order-1 md:order-2"
            >
              <p className="eyebrow mb-5">How It Started</p>
              <h2 className="font-serif text-[28px] md:text-[38px] leading-[1.2] mb-6 text-primary-text">
                A chair worth waiting for, not the fastest one in Andheri West.
              </h2>
              <p className="text-[17px] leading-[1.75] text-secondary-text mb-5">
                Monsoon opened in 2014 after founder Reema Kapoor spent over a decade working in
                some of Mumbai's busiest salons — and grew tired of watching good stylists rush
                through appointments to hit a daily client quota.
              </p>
              <p className="text-[17px] leading-[1.75] text-secondary-text">
                The idea was simple: book fewer chairs per day, charge fairly for the extra time,
                and let every stylist actually do their best work. Over a decade later, that's
                still the whole model — a small, considered space rather than a volume business.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Philosophy pillars */}
      <section className="section-padding bg-white">
        <Container>
          <SectionHeading
            eyebrow="What We Stand For"
            heading="Three principles we don't compromise on."
            align="center"
            className="mb-14"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-lg border border-border bg-background p-8"
              >
                <p.icon size={22} className="text-accent mb-4" strokeWidth={1.5} />
                <h3 className="font-serif text-[22px] mb-3 text-primary-text">{p.title}</h3>
                <p className="text-[15px] leading-relaxed text-secondary-text">{p.text}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Team */}
      <section id="team" className="section-padding bg-background">
        <Container>
          <SectionHeading
            eyebrow="Meet the Team"
            heading="The people behind every appointment."
            subtext="Small team, deliberately — every stylist and therapist here is someone we'd personally recommend."
            className="mb-14"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className="group"
              >
                <div className="rounded-lg overflow-hidden aspect-[4/5] mb-4">
                  <img
                    src={t.img}
                    alt={t.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-[19px] text-primary-text mb-0.5">{t.name}</h3>
                <p className="eyebrow mb-2">{t.role}</p>
                <p className="text-[14px] leading-relaxed text-secondary-text">{t.bio}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Certifications & brands */}
      <section className="section-padding bg-white">
        <Container>
          <div className="grid md:grid-cols-2 gap-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5 }}
            >
              <Award size={22} className="text-accent mb-4" strokeWidth={1.5} />
              <h3 className="font-serif text-[24px] mb-5 text-primary-text">Certifications</h3>
              <ul className="space-y-4">
                {certifications.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-[15px] text-secondary-text leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Sparkles size={22} className="text-accent mb-4" strokeWidth={1.5} />
              <h3 className="font-serif text-[24px] mb-5 text-primary-text">Brands We Use</h3>
              <div className="flex flex-wrap gap-3">
                {brands.map((b) => (
                  <span
                    key={b}
                    className="px-4 py-2 rounded-md border border-border text-[14px] text-secondary-text bg-background"
                  >
                    {b}
                  </span>
                ))}
              </div>
              <p className="text-[14px] text-secondary-text leading-relaxed mt-5">
                Full ingredient and product details are always shared during your consultation —
                just ask.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Hygiene standards */}
      <section className="section-padding bg-background">
        <Container>
          <div className="grid md:grid-cols-12 gap-10 md:gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              className="md:col-span-7"
            >
              <p className="eyebrow mb-5">Hygiene Standards</p>
              <h2 className="font-serif text-[26px] md:text-[34px] leading-[1.2] mb-6 text-primary-text">
                Clean isn't a claim here — it's a process you can watch.
              </h2>
              <ul className="space-y-4">
                {hygieneStandards.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-[15px] text-secondary-text leading-relaxed">
                    <ShieldCheck size={18} className="text-accent shrink-0 mt-0.5" />
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
              className="md:col-span-5"
            >
              <div className="rounded-lg overflow-hidden aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=900&auto=format&fit=crop"
                  alt="Sterilised salon tools laid out at Monsoon Salon & Spa"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* The Monsoon experience */}
      <section className="section-padding bg-white">
        <Container>
          <SectionHeading
            eyebrow="The Space"
            heading="A small, restorative escape from the city."
            subtext="Every detail of the space is chosen to help you slow down for the hour or two you're with us."
            align="center"
            className="mb-14"
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=700&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1595475207225-428b62bda831?q=80&w=700&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=700&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=700&auto=format&fit=crop",
            ].map((src, i) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="rounded-lg overflow-hidden aspect-[3/4]"
              >
                <img src={src} alt="Monsoon Salon & Spa interior" loading="lazy" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <CTABanner
        eyebrow="Come See for Yourself"
        heading="The best way to understand Monsoon is to visit."
        subtext="Book a service, or simply stop by for a consultation — no pressure, no obligation."
      />
    </>
  )
}
