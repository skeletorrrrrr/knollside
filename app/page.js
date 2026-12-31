import Link from "next/link";
import Footer from "@/components/Footer";
import PricingToggle from "@/components/PricingToggle";
import ProductPreview from "@/components/ProductPreview";
import LandingNav from "@/components/LandingNav";
import RoiCalculator from "@/components/RoiCalculator";
import { TIERS } from "@/lib/pricing";

const starterPrice = TIERS.find((tier) => tier.id === "starter").price;

const STEPS = [
  { title: "Set your prices", description: "Choose your trade and enter your materials, services, rates and add-ons." },
  { title: "Share your estimator", description: "Add it to your website or share your own link by text, email or social media." },
  { title: "Get leads", description: "Customers see a price range and send you their contact information and job details." },
];

const FAQS = [
  { q: "Am I locked into the price it shows?", a: "No. Customers see an estimated range based on your pricing. You confirm the final price." },
  { q: "Do I need a website?", a: "No. You get a shareable estimator link. If you have a website, you can also embed it with one line of code." },
  { q: "Can I change my pricing?", a: "Yes. You can change your materials, rates, options and add-ons anytime. Your estimator updates automatically." },
  { q: "What happens to the leads?", a: "They appear in your dashboard with the customer's contact information and job details." },
  { q: "Can competitors see my prices?", a: "Anyone who opens your estimator can see the resulting price ranges. You control what pricing you enter." },
  { q: "Can I cancel?", a: "Yes. Cancel anytime from the billing page." },
];

const primaryButton = "inline-flex items-center justify-center gap-2 rounded-lg bg-[#C39A55] px-6 py-3 text-base font-semibold text-[#211F1B] hover:bg-[#B08A44] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8F6E32]";

export default function LandingPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6">
      <LandingNav />

      <section className="mx-auto max-w-5xl px-1 pb-7 pt-7 text-center sm:pb-8 sm:pt-8">
        <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#DDD3BF] bg-[#F2E8D5] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#765C2F]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B08A44]" aria-hidden="true" />
          For service businesses
        </p>
        <h1 className="font-display text-[42px] font-semibold tracking-tight leading-[1.04] text-[#211F1B] sm:text-[48px] lg:text-[54px]">
          Turn price requests <span className="text-[#8F6E32]">into leads.</span>
        </h1>
        <p className="mx-auto mt-3 max-w-3xl text-lg leading-relaxed text-[#514B40]">
          Give customers an instant estimate using your prices, then follow up from one dashboard.
        </p>
        <div className="mt-5 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link href="/signup" className={primaryButton}>Start free <span aria-hidden="true">→</span></Link>
          <a href="#live-demo" className="inline-flex items-center justify-center rounded-lg border border-[#DDD3BF] bg-white px-6 py-3 text-base font-semibold text-[#211F1B] hover:border-[#8F6E32]">Try the product</a>
        </div>
        <p className="mt-3 text-sm font-medium text-[#5E5649]">One month free · No credit card · From ${starterPrice}/month</p>
      </section>

      <section id="live-demo" className="mx-auto mb-10 max-w-6xl scroll-mt-20 sm:mb-14" aria-label="Interactive product tour">
        <ProductPreview />
      </section>

      <section aria-label="Key benefits" className="mx-auto mb-14 grid max-w-5xl gap-4 border-y border-[#DDD3BF] py-5 sm:grid-cols-3 sm:gap-5 sm:py-6">
        <div className="px-1">
          <p className="font-semibold text-[#211F1B]">Your prices. Your rules.</p>
          <p className="mt-1 text-sm leading-relaxed text-[#5E5649]">Control the rates and confirm the final price.</p>
        </div>
        <div className="px-1 sm:border-l sm:border-[#DDD3BF] sm:pl-5">
          <p className="font-semibold text-[#211F1B]">Your shop, always open.</p>
          <p className="mt-1 text-sm leading-relaxed text-[#5E5649]">Give a rough price on your website or by link, anytime.</p>
        </div>
        <div className="px-1 sm:border-l sm:border-[#DDD3BF] sm:pl-5">
          <p className="font-semibold text-[#211F1B]">Every inquiry organized.</p>
          <p className="mt-1 text-sm leading-relaxed text-[#5E5649]">Track follow-ups, notes, and won or lost jobs.</p>
        </div>
      </section>


      <section id="how" className="mb-14 scroll-mt-24 sm:mb-20">
        <h2 className="mb-5 text-center font-display text-3xl font-semibold tracking-tight sm:text-4xl">How it works</h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="rounded-xl border border-line bg-white p-5 sm:p-6">
              <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F2EDE0] font-semibold text-[#75602F]">
                {index + 1}
              </span>
              <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
              <p className="leading-relaxed text-[#514B40]">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <PricingToggle />

      <section id="faq" className="mx-auto mt-14 max-w-3xl scroll-mt-24 sm:mt-20">
        <h2 className="mb-5 text-center font-display text-3xl font-semibold tracking-tight sm:text-4xl">Common questions</h2>
        <div className="space-y-3">
          {FAQS.map((faq) => (
            <details key={faq.q} className="group rounded-xl border border-line bg-white px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {faq.q}
                <span aria-hidden="true" className="shrink-0 text-xl text-[#8F6E32] transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-[#514B40]">{faq.a}</p>
            </details>
          ))}
          <details className="group rounded-xl border border-line bg-white px-5 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
              What could an extra job be worth to my shop?
              <span aria-hidden="true" className="shrink-0 text-xl text-[#8F6E32] transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mb-4 mt-3 text-[#514B40]">Use your own numbers to estimate the potential revenue from additional leads.</p>
            <RoiCalculator starterPrice={starterPrice} />
          </details>
        </div>
      </section>

      <section className="mt-14 rounded-2xl bg-[#211F1B] px-6 py-10 text-center text-[#F7F3EA] sm:mt-20 sm:px-12 sm:py-14">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Turn your next price request into a lead.</h2>
        <p className="mx-auto mt-3 max-w-xl text-lg text-[#D9D0BB]">Try Knollside free for one month. No credit card required.</p>
        <Link href="/signup" className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#F7F3EA] px-6 py-3 text-base font-semibold text-[#211F1B] hover:bg-white">
          Create my estimator
        </Link>
      </section>

      <Footer />
    </main>
  );
}
