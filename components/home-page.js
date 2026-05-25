import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { FAQList } from "@/components/faq-list";
import { MagneticButton } from "@/components/magnetic-button";
import { Navbar } from "@/components/navbar";
import { Reveal } from "@/components/reveal";
import { ScrollEffects } from "@/components/scroll-effects";
import { SectionHeading } from "@/components/section-heading";
import { siteData } from "@/lib/site-data";

function IconPaw() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M7.7 10.3c1 0 1.8-1.2 1.8-2.6S8.7 5 7.7 5 6 6.2 6 7.7s.8 2.6 1.7 2.6Zm8.6 0c1 0 1.7-1.2 1.7-2.6S17.3 5 16.3 5s-1.8 1.2-1.8 2.7.8 2.6 1.8 2.6ZM4.8 15c1.1 0 2-.9 2-2.1s-.9-2.1-2-2.1-2 .9-2 2.1.9 2.1 2 2.1Zm14.4 0c1.1 0 2-.9 2-2.1s-.9-2.1-2-2.1-2 .9-2 2.1.9 2.1 2 2.1Zm-7.2 4c2.7 0 4.9-1.1 4.9-2.8 0-1.2-.9-2.1-2.2-2.7-.8-.4-1.8-.9-2.7-1.7-.9.8-1.9 1.3-2.7 1.7-1.3.6-2.2 1.5-2.2 2.7 0 1.7 2.2 2.8 4.9 2.8Z" />
    </svg>
  );
}

function IconMap() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M12 2.4c-3.8 0-6.8 3-6.8 6.8 0 5.1 6.1 12.1 6.4 12.4a.55.55 0 0 0 .8 0c.3-.3 6.4-7.3 6.4-12.4 0-3.8-3-6.8-6.8-6.8Zm0 9.4a2.6 2.6 0 1 1 0-5.3 2.6 2.6 0 0 1 0 5.3Z" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M19.1 14.8c-1.3 0-2.5-.2-3.6-.7-.3-.1-.7 0-.9.2l-2.2 2.2a15.8 15.8 0 0 1-6.9-6.9l2.2-2.2c.3-.2.4-.6.2-.9-.4-1.1-.7-2.3-.7-3.6A.9.9 0 0 0 6.3 2H2.9a.9.9 0 0 0-.9.9C2 14.7 9.3 22 18.1 22a.9.9 0 0 0 .9-.9v-3.4a.9.9 0 0 0-.9-.9Z" />
    </svg>
  );
}

function IconChat() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M19.3 4.7A10.6 10.6 0 0 0 12 2a10.8 10.8 0 0 0-9.3 16.1L2 22l4-1.2A10.8 10.8 0 1 0 19.3 4.7ZM8.6 7.8c.2-.4.4-.4.6-.4h.6c.2 0 .4 0 .5.5.2.4.8 1.9.8 2s.1.3 0 .5l-.4.5c-.2.2-.2.3-.1.5.2.4.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.4.3.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.9.9c.3.2.5.3.6.5.1.2.1 1.1-.2 1.6-.3.5-1.3 1-1.8 1.1-.5.1-1.2.1-2-.2a9.7 9.7 0 0 1-3.3-2 11.8 11.8 0 0 1-2.4-3c-.6-1.1-.7-2-.5-2.7.2-.7.8-1.1 1-1.3Z" />
    </svg>
  );
}

function LocalBusinessSchema() {
  const openingHoursSpecification = [
    { dayOfWeek: "https://schema.org/Sunday", opens: "18:00", closes: "21:00" },
    { dayOfWeek: "https://schema.org/Monday", opens: "11:00", closes: "14:00" },
    { dayOfWeek: "https://schema.org/Monday", opens: "18:00", closes: "21:00" },
    { dayOfWeek: "https://schema.org/Tuesday", opens: "11:00", closes: "14:00" },
    { dayOfWeek: "https://schema.org/Tuesday", opens: "18:00", closes: "21:00" },
    { dayOfWeek: "https://schema.org/Wednesday", opens: "11:00", closes: "14:00" },
    { dayOfWeek: "https://schema.org/Wednesday", opens: "18:00", closes: "21:05" },
    { dayOfWeek: "https://schema.org/Thursday", opens: "11:00", closes: "14:00" },
    { dayOfWeek: "https://schema.org/Thursday", opens: "18:00", closes: "21:05" },
    { dayOfWeek: "https://schema.org/Friday", opens: "11:00", closes: "14:00" },
    { dayOfWeek: "https://schema.org/Friday", opens: "18:00", closes: "21:05" },
    { dayOfWeek: "https://schema.org/Saturday", opens: "11:00", closes: "14:00" },
    { dayOfWeek: "https://schema.org/Saturday", opens: "17:00", closes: "20:05" },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "VeterinaryCare",
    name: siteData.businessName,
    description:
      "Independent concept website built from public booking and location information for Pet World Clinic.",
    telephone: siteData.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Usha Park, Bansdroni",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 22.4676001,
      longitude: 88.3656368,
    },
    sameAs: [siteData.bookingUrl, siteData.directionsUrl],
    openingHoursSpecification: openingHoursSpecification.map((item) => ({
      "@type": "OpeningHoursSpecification",
      ...item,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function HomePage() {
  return (
    <>
      <LocalBusinessSchema />
      <ScrollEffects />

      <div id="top" className="relative overflow-x-hidden">
        <div className="floating-orb left-[-10rem] top-28 h-72 w-72 bg-[rgba(33,98,114,0.16)]" />
        <div className="floating-orb right-[-4rem] top-[32rem] h-80 w-80 bg-[rgba(214,238,241,0.95)]" />

        <Navbar
          businessName={siteData.businessName}
          navigation={siteData.navigation}
          ribbonText={siteData.ribbonText}
          ctaUrl={siteData.bookingUrl}
        />

        <main>
          <section className="relative pb-12 pt-8 sm:pb-16 sm:pt-10 lg:pb-24 lg:pt-16">
            <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <Reveal className="relative z-10 flex flex-col gap-8">
                <span className="eyebrow w-fit">
                  <IconPaw />
                  Independent concept for a Kolkata pet clinic
                </span>

                <div className="space-y-6">
                  <h1 className="max-w-[11ch] font-display text-[2.95rem] leading-[0.92] sm:text-6xl lg:max-w-[12ch] lg:text-8xl">
                    {siteData.hero.headline}
                  </h1>
                  <p className="max-w-2xl text-base leading-7 text-[color:var(--muted)] sm:text-xl sm:leading-8">
                    {siteData.hero.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 max-sm:flex-col max-sm:items-stretch">
                  <MagneticButton
                    href={`tel:${siteData.phoneRaw}`}
                    className="max-sm:w-full"
                    ariaLabel="Call Pet World Clinic"
                  >
                    <span className="mr-2">
                      <IconPhone />
                    </span>
                    Call now
                  </MagneticButton>
                  <MagneticButton
                    href={siteData.whatsappUrl}
                    external
                    variant="secondary"
                    className="max-sm:w-full"
                    ariaLabel="Chat on WhatsApp"
                  >
                    <span className="mr-2">
                      <IconChat />
                    </span>
                    WhatsApp
                  </MagneticButton>
                  <MagneticButton
                    href={siteData.directionsUrl}
                    external
                    variant="secondary"
                    className="max-sm:w-full"
                    ariaLabel="Get directions on Google Maps"
                  >
                    <span className="mr-2">
                      <IconMap />
                    </span>
                    Get directions
                  </MagneticButton>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {siteData.metrics.map((metric, index) => (
                    <Reveal key={metric.label} delay={index * 0.08}>
                      <div className="soft-card p-5">
                        <p className="font-display text-3xl text-[color:var(--ink)]">
                          {metric.value}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
                          {metric.label}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </Reveal>

              <Reveal className="relative max-lg:mt-2">
                <div className="absolute inset-0 translate-x-8 translate-y-10 rounded-[36px] bg-[linear-gradient(135deg,rgba(33,98,114,0.12),rgba(255,255,255,0.45))]" />
                <div className="glass-panel relative overflow-hidden p-4 sm:p-6">
                  <div className="grid-stroke absolute inset-0 opacity-50" />
                  <div
                    className="relative overflow-hidden rounded-[28px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.65),rgba(255,250,240,0.2))] p-3"
                    data-gsap-parallax
                  >
                    <Image
                      src="/images/clinic-hero.jpg"
                      alt="Publicly visible Pet World Clinic booking image featuring a happy dog illustration and clinic branding."
                      width={720}
                      height={896}
                      className="h-auto w-full rounded-[22px] object-cover shadow-[0_18px_50px_rgba(55,33,20,0.14)]"
                      priority
                    />
                  </div>

                  <div className="relative mt-4 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[24px] border border-white/60 bg-white/82 p-4">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
                        Public details
                      </p>
                      <p className="mt-2 text-base text-[color:var(--ink)]">
                        {siteData.locationShort}
                      </p>
                      <p className="mt-1 text-sm text-[color:var(--muted)]">
                        Call, WhatsApp, booking, and directions all stay one tap away.
                      </p>
                    </div>
                    <div className="rounded-[24px] border border-white/60 bg-[color:var(--primary)] p-4 text-white">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
                        Brand mood
                      </p>
                      <p className="mt-2 text-base">
                        The official site uses a teal-led palette, anchored by the live primary brand color `#216272`.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          <section id="about" className="section-padding">
            <div className="container-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
              <Reveal data-gsap-reveal="true">
                <SectionHeading
                  eyebrow="About the concept"
                  title="A custom one-page experience shaped by verified public signals, not generic filler."
                  copy="This concept takes the publicly visible clinic details seriously: a Bansdroni location, an animal-polyclinic positioning, online booking access, and short paths to call or WhatsApp. The result is a premium site direction that feels locally grounded instead of template-driven."
                />
              </Reveal>

              <div className="grid gap-5">
                {siteData.highlights.map((item, index) => (
                  <Reveal key={item.title} delay={index * 0.1} className="soft-card p-6" data-gsap-card="true">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--primary)]">
                      Insight {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-4 text-2xl font-semibold text-[color:var(--ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-base leading-7 text-[color:var(--muted)]">
                      {item.description}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section id="services" className="section-padding pt-2 sm:pt-4 lg:pt-0">
            <div className="container-shell">
              <SectionHeading
                eyebrow="Services"
                title="Publicly listed care options, presented with more clarity and confidence."
                copy="Only known services are shown here. Each card reflects information visible on the clinic's public booking page, while leaving room for richer service detail later."
              />

              <div className="mt-12 grid gap-5 lg:grid-cols-3">
                {siteData.services.map((service, index) => (
                  <Reveal key={service.title} delay={index * 0.08} className="soft-card flex h-full flex-col gap-4 p-6" data-gsap-card="true">
                    <div className="flex items-center justify-between gap-4">
                      <span className="eyebrow">{service.meta}</span>
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[rgba(33,98,114,0.12)] text-[color:var(--primary)]">
                        <IconPaw />
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold text-[color:var(--ink)]">
                      {service.title}
                    </h3>
                    <p className="text-base leading-7 text-[color:var(--muted)]">
                      {service.description}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section id="highlights" className="section-padding pt-2 sm:pt-4 lg:pt-0">
            <div className="container-shell">
              <div className="glass-panel overflow-hidden">
                <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:p-12">
                  <div data-gsap-reveal="true">
                    <SectionHeading
                      eyebrow="Clinic highlights"
                      title="Case-study style storytelling, adapted for a real pet care business."
                      copy="Instead of pretending there are portfolio projects, this section frames the clinic's most useful public touchpoints as three clear care journeys."
                    />
                  </div>

                  <div className="grid gap-5">
                    {siteData.journeyCards.map((item, index) => (
                      <Reveal key={item.title} delay={index * 0.08} className="rounded-[28px] border border-white/60 bg-white/80 p-6" data-gsap-card="true">
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-display text-5xl text-[color:var(--primary)]">
                            {item.label}
                          </span>
                          <span className="rounded-full bg-[rgba(33,98,114,0.1)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--muted)]">
                            Care path
                          </span>
                        </div>
                        <h3 className="mt-5 text-2xl font-semibold text-[color:var(--ink)]">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-base leading-7 text-[color:var(--muted)]">
                          {item.text}
                        </p>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="process" className="section-padding pt-2 sm:pt-4 lg:pt-0">
            <div id="process-shell" className="container-shell grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
              <div id="process-pin" className="glass-panel h-fit p-6 sm:p-8 lg:p-10">
                <SectionHeading
                  eyebrow="Process"
                  title="A streamlined journey from first worry to next action."
                  copy="This pinned panel stays visible while each step scrolls by, reinforcing the practical flow a pet parent would actually follow."
                />
                <div className="mt-8 flex flex-wrap gap-3">
                  <MagneticButton href={siteData.bookingUrl} external>
                    Book consultation
                  </MagneticButton>
                  <MagneticButton href={siteData.whatsappUrl} external variant="secondary">
                    Ask on WhatsApp
                  </MagneticButton>
                </div>
              </div>

              <div className="grid gap-5">
                {siteData.process.map((item, index) => (
                  <Reveal key={item.step} className="soft-card p-6 sm:p-8" data-gsap-card="true">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[color:var(--primary)]">
                          Step {String(index + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-3 text-2xl font-semibold text-[color:var(--ink)]">
                          {item.step}
                        </h3>
                      </div>
                      <span className="inline-flex h-12 min-w-12 items-center justify-center rounded-full bg-[rgba(33,98,114,0.12)] text-lg font-semibold text-[color:var(--primary)]">
                        {index + 1}
                      </span>
                    </div>
                    <p className="mt-4 text-base leading-7 text-[color:var(--muted)]">
                      {item.description}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="section-padding pt-2 sm:pt-4 lg:pt-0">
            <div className="container-shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
              <div data-gsap-reveal="true">
                <SectionHeading
                  eyebrow="Why choose this direction"
                  title="Trust is built through clarity, local relevance, and easy actions."
                  copy="These reasons stay rooted in public information rather than inflated promises. The design makes them easier to scan and easier to believe."
                />
                <div className="mt-8 grid gap-4">
                  {siteData.reasons.map((reason, index) => (
                    <Reveal key={reason} delay={index * 0.07} className="soft-card flex items-start gap-4 p-5">
                      <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[rgba(33,98,114,0.12)] text-[color:var(--accent)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="text-base leading-7 text-[color:var(--ink)]">{reason}</p>
                    </Reveal>
                  ))}
                </div>
              </div>

              <Reveal className="glass-panel grid gap-4 p-6 sm:p-8" data-gsap-card="true">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
                  Gallery
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="relative min-h-[280px] overflow-hidden rounded-[28px] border border-white/60 sm:col-span-2">
                    <Image
                      src="/images/clinic-hero.jpg"
                      alt="Publicly accessible Pet World Clinic visual used for inspiration in this independent concept."
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(55,33,20,0.72)] to-transparent p-6 text-white">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
                        Public visual
                      </p>
                      <p className="mt-2 max-w-lg text-base leading-7">
                        The concept borrows its warmth and friendliness from the clinic's public booking image.
                      </p>
                    </div>
                  </div>
                  <div className="rounded-[28px] border border-white/60 bg-[linear-gradient(135deg,rgba(33,98,114,0.18),rgba(255,255,255,0.9))] p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
                      Placeholder slot
                    </p>
                    <h3 className="mt-3 text-xl font-semibold text-[color:var(--ink)]">
                      Storefront or clinic interior
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
                      Additional approved public photos can replace this card later without changing the page structure.
                    </p>
                  </div>
                  <div className="rounded-[28px] border border-white/60 bg-[linear-gradient(135deg,rgba(79,147,160,0.16),rgba(255,255,255,0.94))] p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
                      Placeholder slot
                    </p>
                    <h3 className="mt-3 text-xl font-semibold text-[color:var(--ink)]">
                      Care or grooming snapshot
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
                      Keeping these placeholders honest is better than inventing visuals the clinic never approved.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          <section className="section-padding pt-2 sm:pt-4 lg:pt-0">
            <div className="container-shell">
              <div className="glass-panel p-6 sm:p-8 lg:p-12">
                <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                  <div data-gsap-reveal="true">
                    <SectionHeading
                      eyebrow="Reputation"
                      title="No invented testimonials. No borrowed praise. Just a section ready for verified proof."
                      copy="Public feedback can absolutely strengthen this site later, but this concept keeps the reputation area clean until the clinic wants approved review content or direct embeds."
                    />
                  </div>

                  <div className="grid gap-4">
                    <Reveal className="rounded-[28px] border border-white/60 bg-white/78 p-6" data-gsap-card="true">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
                        Public platforms
                      </p>
                      <h3 className="mt-3 text-2xl font-semibold text-[color:var(--ink)]">
                        Customer feedback visible on public platforms can be highlighted here.
                      </h3>
                      <p className="mt-3 text-base leading-7 text-[color:var(--muted)]">
                        Until then, the section points visitors toward a genuine review flow instead of showing fictional quotes.
                      </p>
                    </Reveal>
                    <Reveal className="flex flex-wrap gap-3" delay={0.1}>
                      <MagneticButton href={siteData.googleReviewUrl} external>
                        Open review page
                      </MagneticButton>
                      <MagneticButton href={siteData.bookingUrl} external variant="secondary">
                        Open booking page
                      </MagneticButton>
                    </Reveal>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="faq" className="section-padding pt-2 sm:pt-4 lg:pt-0">
            <div className="container-shell grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
              <div data-gsap-reveal="true">
                <SectionHeading
                  eyebrow="FAQ"
                  title="The kind of questions pet parents ask before they tap call."
                  copy="This FAQ keeps the answers grounded in the clinic's visible public information and avoids making unsupported claims."
                />
              </div>
              <Reveal>
                <FAQList items={siteData.faqs} />
              </Reveal>
            </div>
          </section>

          <section id="contact" className="section-padding pt-2 sm:pt-4 lg:pt-0">
            <div className="container-shell grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
              <div className="grid gap-6">
                <Reveal>
                  <SectionHeading
                    eyebrow="Contact"
                    title="Built for fast action on mobile, with the clinic details kept front and center."
                    copy="Phone, WhatsApp, booking, and map links stay visible because those are the actions that matter most when a pet needs attention."
                  />
                </Reveal>

                <Reveal className="soft-card p-6 sm:p-8" data-gsap-card="true">
                  <div className="grid gap-5">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
                        Phone
                      </p>
                      <a
                        href={`tel:${siteData.phoneRaw}`}
                        className="mt-2 block text-2xl font-semibold text-[color:var(--ink)]"
                      >
                        {siteData.phoneDisplay}
                      </a>
                    </div>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
                        Address
                      </p>
                      <p className="mt-2 text-base leading-7 text-[color:var(--ink)]">
                        {siteData.location}
                      </p>
                    </div>
                    <div className="grid gap-3">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
                        Hours listed publicly
                      </p>
                      <div className="grid gap-2">
                        {siteData.hours.map((item) => (
                          <div
                            key={item.day}
                            className="flex items-start justify-between gap-6 rounded-2xl border border-white/60 bg-white/70 px-4 py-3"
                          >
                            <span className="font-medium text-[color:var(--ink)]">
                              {item.day}
                            </span>
                            <span className="max-w-[14rem] text-right text-sm leading-6 text-[color:var(--muted)]">
                              {item.hours}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>

              <div className="grid gap-6">
                <Reveal>
                  <ContactForm whatsappUrl={siteData.whatsappUrl} />
                </Reveal>

                <Reveal className="soft-card overflow-hidden p-3 sm:p-4" data-gsap-card="true">
                  <div className="grid gap-4">
                    <div className="px-3 pt-2 sm:px-4">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
                        Find us
                      </p>
                      <h3 className="mt-2 font-display text-3xl text-[color:var(--ink)]">
                        Open the clinic in Google Maps
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[color:var(--muted)] sm:text-base">
                        Use the live map for directions to Pet World Clinic in
                        Usha Park, Bansdroni.
                      </p>
                    </div>

                    <iframe
                      title="Pet World Clinic on Google Maps"
                      src={siteData.mapEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-[320px] w-full rounded-[28px] border border-white/70 bg-white"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-4 px-3 pb-2 sm:px-4">
                      <p className="text-sm leading-6 text-[color:var(--muted)]">
                        {siteData.location}
                      </p>
                      <MagneticButton
                        href={siteData.directionsUrl}
                        external
                        variant="secondary"
                        ariaLabel="Open Pet World Clinic in Google Maps"
                      >
                        <span className="mr-2">
                          <IconMap />
                        </span>
                        Open map
                      </MagneticButton>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/50 py-10">
          <div className="container-shell flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex items-start gap-4">
              <Image
                src="/images/pet-world-logo.jpg"
                alt="Pet World Clinic logo"
                width={52}
                height={52}
                className="h-13 w-13 rounded-full border border-white/70 bg-white object-cover shadow-[0_10px_24px_rgba(33,98,114,0.14)]"
              />
              <div>
                <p className="font-display text-3xl text-[color:var(--ink)]">
                  {siteData.businessName}
                </p>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-[color:var(--muted)]">
                Independent website concept by PanTech, created from publicly
                visible information for presentation and planning purposes only.
              </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <MagneticButton href={`tel:${siteData.phoneRaw}`}>Call</MagneticButton>
              <MagneticButton href={siteData.whatsappUrl} external variant="secondary">
                WhatsApp
              </MagneticButton>
              <MagneticButton href={siteData.directionsUrl} external variant="secondary">
                Directions
              </MagneticButton>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
