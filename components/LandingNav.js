import Link from "next/link";

const LINKS = [
  { href: "#live-demo", label: "Demo" },
  { href: "#how", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function LandingNav() {
  return (
    <nav aria-label="Main navigation" className="sticky top-0 z-30 -mx-4 border-b border-line bg-[#F7F3EA]/95 px-4 backdrop-blur sm:-mx-6 sm:px-6">
      <div className="flex min-h-[64px] items-center justify-between gap-3">
        <Link href="/" aria-label="Knollside home" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/knollside-logo.png" alt="Knollside" className="h-7 w-auto sm:h-8" />
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-[#514B40] hover:text-[#211F1B]">
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <Link href="/login" className="text-sm font-medium text-[#514B40] hover:text-[#211F1B]">Log in</Link>
          <Link href="/signup" className="whitespace-nowrap rounded-lg bg-[#C39A55] px-3.5 py-2.5 text-sm font-semibold text-[#211F1B] hover:bg-[#B08A44]">
            Start free
          </Link>
        </div>
      </div>
    </nav>
  );
}
