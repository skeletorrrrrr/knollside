"use client";

import { useRef, useState } from "react";
import { getIndustry } from "@/lib/industries";
import { calculateEstimate, money } from "@/lib/pricing";

const TRADES = [
  { id: "countertops", label: "Countertops", slug: "demo" },
  { id: "auto_glass", label: "Auto glass", slug: "demo-autoglass" },
  { id: "roofing", label: "Roofing", slug: "demo-roofing" },
  { id: "plumbing", label: "Plumbing", slug: "demo-plumbing" },
  { id: "hvac", label: "HVAC", slug: "demo-hvac" },
  { id: "electrical", label: "Electrical", slug: "demo-electrical" },
  { id: "landscaping", label: "Landscaping", slug: "demo-landscaping" },
];

const STATUS = {
  new: { label: "New", style: "bg-[#F2E8D5] text-[#765C2F]" },
  contacted: { label: "Contacted", style: "bg-[#F6EAD4] text-[#775924]" },
  won: { label: "Won", style: "bg-[#DFEEE3] text-[#36563E]" },
  lost: { label: "Lost", style: "bg-[#F4E4DE] text-[#814B3E]" },
};
const materialSwatches = [
  "linear-gradient(135deg,#1F2322,#676966 46%,#242928)",
  "linear-gradient(125deg,#f7f1e7,#e5dac8 39%,#f9f6ed 45%,#caba9e 48%,#f6f0e4 52%,#e1d4bb)",
  "linear-gradient(137deg,#fbf9f4 22%,#a5a5a0 24%,#efebe4 27%,#f9f7f1 68%,#bfbfba 70%,#f4f1e9 73%)",
];

function Arrow({ className = "" }) {
  return <svg className={className} aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
}

function priceRange(estimate) {
  return money(estimate.low) + " – " + money(estimate.high);
}

export default function ProductPreview() {
  const [tradeIndex, setTradeIndex] = useState(0);
  const [itemIndex, setItemIndex] = useState(0);
  const [quantity, setQuantity] = useState(getIndustry(TRADES[0].id).quantity.default);
  const [lead, setLead] = useState(null);
  const [status, setStatus] = useState("new");
  const dashboardRef = useRef(null);

  const trade = TRADES[tradeIndex];
  const industry = getIndustry(trade.id);
  const starter = industry.starter;
  const item = starter.items[itemIndex];
  const option = starter.options[0];
  const hasQuantity = industry.quantity_type !== "none";
  const unit = industry.terms.quantityUnit;
  const quantityText = hasQuantity ? quantity + " " + unit : "One service";
  const range = industry.quantity;
  const estimate = calculateEstimate({
    item,
    laborRate: starter.labor_rate,
    option,
    quantity: hasQuantity ? quantity : 1,
    selectedAddons: [],
    minPrice: 0,
    spreadPct: 10,
  });
  const current = { item: item.name, trade: trade.label, quantity: quantityText, option: option?.name, estimate };
  const shown = lead || current;

  function chooseTrade(index) {
    setTradeIndex(index);
    setItemIndex(0);
    setQuantity(getIndustry(TRADES[index].id).quantity.default);
    setLead(null);
    setStatus("new");
  }

  function sendSample() {
    setLead(current);
    setStatus("new");
    if (window.matchMedia("(max-width: 767px)").matches) {
      requestAnimationFrame(() => dashboardRef.current?.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      }));
    }
  }

  return (
    <div className="overflow-hidden rounded-[22px] border border-[#39342B] bg-[#211F1B] p-2 shadow-[0_24px_70px_rgba(33,31,27,0.15)] sm:p-3">
      <div className="flex flex-col gap-3 px-3 pb-4 pt-2 sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E9D7B5] font-display text-lg font-bold text-[#211F1B]">K</span>
          <div>
            <p className="text-sm font-semibold leading-tight text-white">Knollside product tour</p>
            <p className="text-xs leading-tight text-[#C9C0AC]">Interactive sample workspace</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex min-w-0 items-center gap-2">
            <span className="text-xs font-medium text-[#EDE6D6]">Trade</span>
            <select aria-label="Choose your trade" value={tradeIndex} onChange={(e) => chooseTrade(Number(e.target.value))}
              className="rounded-lg border border-[#605746] bg-[#342F27] px-3 py-2 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E9D7B5]">
              {TRADES.map((entry, index) => <option key={entry.id} value={index}>{entry.label}</option>)}
            </select>
          </label>
          <a href={"/embed/" + trade.slug} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs font-semibold text-[#E9D7B5] underline underline-offset-4">Full demo <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div className="relative grid min-w-0 overflow-hidden rounded-[16px] bg-[#FAF7F0] md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <section aria-label="Customer estimator preview" className="min-w-0 bg-white p-5 lg:p-7">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F0E8D8] text-xs font-bold text-[#765C2F]">01</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#77766D]">Customer view</span>
            </div>
            <span className="rounded-full border border-[#EDE6D6] px-2 py-1 text-xs font-medium text-[#645B4C]">Public estimator</span>
          </div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#211F1B]">Configure your project</h2>
          <div role="group" aria-label={"Choose " + industry.terms.item} className="mt-4 grid grid-cols-3 gap-2">
            {starter.items.map((entry, index) => (
              <button key={entry.name} type="button" aria-pressed={itemIndex === index} onClick={() => setItemIndex(index)}
                className={"min-w-0 rounded-lg border p-2 text-left text-xs font-semibold leading-snug transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#98753C] " + (itemIndex === index ? "border-[#98753C] bg-[#F8F3E8] text-[#342A1C]" : "border-[#EDE6D6] bg-white text-[#514B40] hover:border-[#98753C]")}>
                {trade.id === "countertops" ? <span className="mb-2 block h-9 rounded-md" style={{ background: materialSwatches[index] }} aria-hidden="true" /> : <span className="mb-2 flex h-8 w-8 items-center justify-center rounded-md bg-[#F2EDE0] text-xs font-bold text-[#75602F]" aria-hidden="true">{String(index+1).padStart(2,"0")}</span>}
                <span className="block">{entry.name}</span>
              </button>
            ))}
          </div>
          {hasQuantity ? (
            <label className="mt-4 block">
              <span className="flex items-center justify-between gap-2 text-sm font-medium text-[#514B40]"><span>{industry.terms.quantity}</span><strong className="text-[#211F1B]">{quantityText}</strong></span>
              <input aria-label={industry.terms.quantity} type="range" min={range.min} max={range.max}
                step={Number.isInteger(range.min) ? 1 : 0.5} value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}
                className="mt-2 w-full accent-[#98753C]" />
            </label>
          ) : (
            <p className="mt-4 text-sm font-medium text-[#514B40]">{quantityText}{option?.name ? " · " + option.name : ""}</p>
          )}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DDD3BF] bg-[#F2E8D5] px-4 py-3" aria-live="polite">
            <div>
              <span className="block text-xs font-semibold text-[#765C2F]">Instant estimated range</span>
              <p className="mt-0.5 text-2xl font-bold tracking-tight tabular-nums text-[#211F1B]">{priceRange(estimate)}</p>
            </div>
            <span className="text-xs font-medium text-[#765C2F]">Estimate only</span>
          </div>
          <button type="button" onClick={sendSample} className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#C39A55] px-4 py-3 text-sm font-semibold text-[#211F1B] transition-colors hover:bg-[#B08A44] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8F6E32]">
            Send sample inquiry <Arrow />
          </button>
          <p className="mt-2 text-xs text-[#645B4C]">Example pricing. No details or payment required.</p>
        </section>

        <section ref={dashboardRef} aria-label="Shop lead dashboard preview" className="min-w-0 scroll-mt-20 border-t border-[#DDD3BF] bg-[#F7F3EA] p-5 md:border-l md:border-t-0 lg:p-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F2E8D5] text-xs font-bold text-[#765C2F]">02</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#776D5E]">Business view</span>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-white px-2 py-1 text-xs font-semibold text-[#765C2F]"><span className="h-1.5 w-1.5 rounded-full bg-[#B08A44]" aria-hidden="true" /> Lead inbox</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#211F1B]">Your leads</h2>
            <span className="text-xs font-medium text-[#6C6252]">{lead ? "1 sample lead" : "Preview"}</span>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-1 sm:gap-2" role="group" aria-label="Sample lead status">
            {Object.keys(STATUS).map((value) => (
              <button key={value} type="button" disabled={!lead} aria-pressed={!!lead && status === value} onClick={() => setStatus(value)}
                className={"rounded-lg border px-1.5 py-2 text-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#765C2F] disabled:cursor-default " + (lead && status === value ? "border-[#C3A367] " + STATUS[value].style : "border-[#DDD3BF] bg-white text-[#6C6252] enabled:hover:border-[#B08A44]")}>
                <span className="block text-base font-bold tabular-nums">{lead && status === value ? 1 : 0}</span>
                <span className="block text-[11px] font-medium">{STATUS[value].label}</span>
              </button>
            ))}
          </div>
          <div className={"mt-4 overflow-hidden rounded-xl border bg-white transition-colors " + (lead ? "border-[#B08A44]" : "border-[#DDD3BF]")}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDE6D6] px-4 py-3">
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2E8D5] text-xs font-bold text-[#765C2F]">SC</span>
                <div>
                  <p className="text-sm font-semibold text-[#211F1B]">Sample customer</p>
                  <p className="break-all text-xs text-[#6C6252]">sample@example.com</p>
                </div>
              </div>
              <span aria-live="polite" className={"rounded-full px-2.5 py-1 text-xs font-semibold " + (lead ? STATUS[status].style : "bg-[#F1F0EB] text-[#6C6252]")}>{lead ? STATUS[status].label : "Awaiting inquiry"}</span>
            </div>
            <div className="px-4 py-3">
              <p className="text-xs font-medium text-[#6C6252]">Project details</p>
              <p className="mt-1 text-sm font-bold text-[#211F1B]">{shown.item} · {shown.trade}</p>
              <p className="mt-1 text-xs text-[#6C6252]">{shown.quantity}{shown.option ? " · " + shown.option : ""}</p>
              <p className="mt-3 text-xs font-medium text-[#6C6252]">Customer&apos;s estimate</p>
              <p className="text-xl font-bold tracking-tight text-[#211F1B]">{priceRange(shown.estimate)}</p>
            </div>
            <div className="border-t border-[#EDE6D6] bg-[#FAF7F0] px-4 py-2.5 text-xs font-medium text-[#765C2F]" aria-live="polite">
              {lead ? "Inquiry received. Choose a status to track your follow-up." : "Send the inquiry to see this lead arrive."}
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#514B40]">See who asked, what they want, and what they expect to spend before you call back.</p>
        </section>
      </div>
      <p className="px-3 pb-1 pt-3 text-center text-xs text-[#D9D0BB]">This is a simulated inquiry. Nothing is sent to a real shop.</p>
    </div>
  );
}
