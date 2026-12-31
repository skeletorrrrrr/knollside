"use client";

import { useState } from "react";
import Link from "next/link";
import { TIERS } from "@/lib/pricing";

export default function PricingToggle() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="mx-auto max-w-5xl scroll-mt-24">
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#211F1B] sm:text-4xl">Simple pricing.</h2>
          <p className="mt-2 text-base text-[#5E5649]">One month free. No credit card required to start.</p>
        </div>
        <div role="group" aria-label="Billing period" className="inline-flex self-start rounded-xl border border-[#DDD3BF] bg-[#F2E8D5] p-1">
          <button type="button" onClick={() => setYearly(false)} aria-pressed={!yearly}
            className={"rounded-lg px-4 py-2 text-sm font-semibold transition-colors " + (!yearly ? "bg-white text-[#211F1B] shadow-sm" : "text-[#5E5649] hover:text-[#211F1B]")}>
            Monthly
          </button>
          <button type="button" onClick={() => setYearly(true)} aria-pressed={yearly}
            className={"flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors " + (yearly ? "bg-white text-[#211F1B] shadow-sm" : "text-[#5E5649] hover:text-[#211F1B]")}>
            Yearly <span className="rounded-full bg-[#F2E8D5] px-2 py-1 text-[10px] font-bold uppercase text-[#765C2F]">2 months free</span>
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {TIERS.map((tier) => {
          const annualPrice = tier.annual;
          const savings = tier.price * 12 - annualPrice;
          const isStarter = tier.id === "starter";
          return (
            <article key={tier.id} className={"flex min-w-0 flex-col rounded-2xl border bg-white p-5 sm:p-6 " + (isStarter ? "border-[#B08A44] shadow-[0_8px_30px_rgba(33,31,27,0.07)]" : "border-[#DDD3BF]")}>
              <div className="flex min-h-7 flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-[#211F1B]">{tier.name}</h3>
                {tier.highlight && <span className="rounded-full bg-[#F2E8D5] px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#765C2F]">{tier.highlight}</span>}
              </div>
              <p className="mt-4 font-mono text-[32px] font-bold tracking-tight text-[#211F1B]">
                ${(yearly ? tier.annual : tier.price).toLocaleString()}
                <span className="ml-1 font-body text-sm font-medium text-[#5E5649]">/{yearly ? "yr" : "mo"}</span>
              </p>
              <p className="mt-1 text-xs font-medium text-[#5E5649]">
                {yearly ? "Save $" + savings.toLocaleString() + " a year" : "Billed monthly"}
              </p>
              <p className="mt-4 min-h-10 text-sm leading-relaxed text-[#514B40]">{tier.blurb}</p>
              <div className="mt-4 border-t border-[#EDE6D6] pt-4">
                <ul className="space-y-2.5">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm leading-snug text-[#514B40]">
                      <span aria-hidden="true" className="shrink-0 font-bold text-[#8F6E32]">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto pt-6">
                <Link href="/signup" className={"block rounded-lg border px-4 py-3 text-center text-sm font-semibold transition-colors " + (isStarter ? "border-[#B08A44] bg-[#C39A55] text-[#211F1B] hover:bg-[#B08A44]" : "border-[#DDD3BF] text-[#211F1B] hover:border-[#8F6E32] hover:bg-[#FAF7F0]")}>Start free</Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
