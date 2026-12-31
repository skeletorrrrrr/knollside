"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabaseBrowser } from "@/lib/supabaseClient";
import { INDUSTRY_LIST } from "@/lib/industries";

const inputClass = "w-full rounded-xl border border-[#DDD3BF] bg-white px-4 py-2.5 text-base text-[#211F1B] placeholder:text-[#756B5B] focus:border-[#8F6E32] focus:outline-none focus:ring-2 focus:ring-[#F2E8D5]";
const actionClass = "flex w-full items-center justify-center gap-2 rounded-xl bg-[#C39A55] px-4 py-3 text-base font-semibold text-[#211F1B] transition-colors hover:bg-[#B08A44] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8F6E32] disabled:opacity-60";

function SignupLayout({ children }) {
  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,#FFFDF8_0%,#F7F3EA_65%)] px-4 pb-6 pt-5 sm:px-6 sm:pt-8">
      <header className="mx-auto mb-5 flex max-w-[440px] justify-center sm:mb-7">
        <Link href="/" aria-label="Knollside home">
          <img src="/knollside-logo.png" alt="Knollside" className="h-9 w-auto" />
        </Link>
      </header>
      <section className="mx-auto max-w-[440px] rounded-[24px] border border-[#DDD3BF] bg-white px-6 py-7 shadow-[0_18px_55px_rgba(33,31,27,0.07)] sm:px-9 sm:py-8">
        {children}
      </section>
      <p className="mx-auto mt-5 text-center text-sm text-[#5E5649]">
        Already have an account? <Link href="/login" className="font-semibold text-[#211F1B] underline underline-offset-4">Log in</Link>
      </p>
    </main>
  );
}
export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [industry, setIndustry] = useState(INDUSTRY_LIST[0].id);
  const [starterMode, setStarterMode] = useState("template");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [codeStep, setCodeStep] = useState(false);
  const [code, setCode] = useState("");
  const [resending, setResending] = useState(false);
  const [resendMsg, setResendMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const supabase = supabaseBrowser();
    // For "other", starter_mode chooses blank vs a generic sample set; other
    // industries always use their template.
    const starter_mode = industry === "other" ? starterMode : "template";
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { industry, starter_mode } },
    });
    setLoading(false);
    if (error) {
      setError(error.message || "Something went wrong. Please try again.");
      return;
    }
    if (data.session) {
      // email confirmation is off in the Supabase project, go straight in
      router.push("/dashboard");
    } else {
      // email confirmation is on, show the code-entry step below. We use a
      // typed-in numeric code rather than a magic link: link-scanning bots
      // (Gmail and some corporate mail security gateways) auto-visit links
      // in incoming email to check them for safety, which silently burns a
      // single-use confirmation link before the real user ever clicks it.
      // A code the user types in isn't clickable, so it can't get
      // pre-consumed that way. The business row gets created on first
      // login after this, using the industry saved above (see lib/business.js).
      setCodeStep(true);
    }
  }

  async function handleVerifyCode(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const supabase = supabaseBrowser();
    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token: code.trim(),
      type: "signup",
    });
    setLoading(false);
    if (error) {
      setError(error.message || "That code didn't work. Check it and try again.");
      return;
    }
    if (data.session) {
      router.push("/dashboard");
    } else {
      router.push("/login");
    }
  }

  async function handleResend() {
    setResending(true);
    setError("");
    setResendMsg("");
    const supabase = supabaseBrowser();
    const { error } = await supabase.auth.resend({ type: "signup", email });
    setResending(false);
    if (error) setError(error.message || "Couldn't resend the code. Try again in a moment.");
    else setResendMsg("New code sent.");
  }

  if (codeStep) {
    return (
      <SignupLayout>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-[#211F1B] sm:text-4xl">Check your email.</h1>
        <p className="mt-3 break-words text-base leading-relaxed text-[#5E5649]">We sent a confirmation code to <strong className="text-[#211F1B]">{email}</strong>. Enter it to finish creating your account.</p>
        <form onSubmit={handleVerifyCode} className="mt-6 space-y-4">
          <label className="block text-sm font-semibold text-[#211F1B]">
            Confirmation code
            <input type="text" inputMode="numeric" autoComplete="one-time-code" required autoFocus placeholder="Enter your code" value={code} onChange={(e) => setCode(e.target.value)} className={inputClass + " mt-2 tracking-widest"} />
          </label>
          {error && <p role="alert" className="rounded-lg bg-[#F8E9E4] p-3 text-sm text-[#8A3D33]">{error}</p>}
          {resendMsg && <p role="status" className="text-sm font-medium text-[#765C2F]">{resendMsg}</p>}
          <button type="submit" disabled={loading} className={actionClass}>{loading ? "Confirming..." : "Verify and continue"}</button>
        </form>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-[#5E5649]">
          <p>Didn't get it? <button type="button" onClick={handleResend} disabled={resending} className="font-semibold text-[#211F1B] underline underline-offset-2 disabled:opacity-60">{resending ? "Sending..." : "Resend code"}</button></p>
          <button type="button" onClick={() => setCodeStep(false)} className="font-semibold text-[#211F1B] underline underline-offset-2">Change email</button>
        </div>
      </SignupLayout>
    );
  }

  return (
    <SignupLayout>
      <div className="text-center">
        <h1 className="font-display text-[32px] font-semibold leading-tight tracking-tight text-[#211F1B]">Start your free month.</h1>
        <p className="mt-2 text-sm text-[#5E5649]">No credit card required.</p>
      </div>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <label className="block text-sm font-semibold text-[#211F1B]">
          Email
          <input type="email" required autoComplete="email" placeholder="you@yourbusiness.com" value={email}
            onChange={(e) => setEmail(e.target.value)} className={inputClass + " mt-1.5"} />
        </label>
        <div>
          <label htmlFor="signup-password" className="block text-sm font-semibold text-[#211F1B]">Password</label>
          <div className="relative mt-1.5">
            <input id="signup-password" type={passwordVisible ? "text" : "password"} required minLength={6} autoComplete="new-password" placeholder="At least 6 characters" value={password}
              onChange={(e) => setPassword(e.target.value)} className={inputClass + " pr-20"} />
            <button type="button" aria-label={passwordVisible ? "Hide password" : "Show password"} aria-pressed={passwordVisible}
              onClick={() => setPasswordVisible((visible) => !visible)} className="absolute inset-y-0 right-3 px-1 text-sm font-semibold text-[#8F6E32]">
              {passwordVisible ? "Hide" : "Show"}
            </button>
          </div>
        </div>
        <div>
          <label htmlFor="signup-industry" className="block text-sm font-semibold text-[#211F1B]">Business type</label>
          <select id="signup-industry" value={industry} onChange={(e) => setIndustry(e.target.value)}
            className={inputClass + " mt-1.5 cursor-pointer"}>
            {INDUSTRY_LIST.map((entry) => (
              <option key={entry.id} value={entry.id}>{entry.label}</option>
            ))}
          </select>
        </div>
        {industry === "other" && (
          <div className="rounded-xl border border-[#DDD3BF] bg-[#FAF7F0] p-3">
            <p className="mb-2 text-sm font-semibold text-[#211F1B]">Choose your starting point</p>
            <div role="group" aria-label="Starting point" className="grid grid-cols-2 gap-2">
              <button type="button" aria-pressed={starterMode === "template"} onClick={() => setStarterMode("template")}
                className={"rounded-lg border px-3 py-2.5 text-sm font-semibold " + (starterMode === "template" ? "border-[#B08A44] bg-[#F2E8D5] text-[#211F1B]" : "border-[#DDD3BF] bg-white text-[#5E5649]")}>
                Use a template
              </button>
              <button type="button" aria-pressed={starterMode === "blank"} onClick={() => setStarterMode("blank")}
                className={"rounded-lg border px-3 py-2.5 text-sm font-semibold " + (starterMode === "blank" ? "border-[#B08A44] bg-[#F2E8D5] text-[#211F1B]" : "border-[#DDD3BF] bg-white text-[#5E5649]")}>
                Start blank
              </button>
            </div>
          </div>
        )}

        {error && <p role="alert" className="rounded-lg bg-[#F8E9E4] p-3 text-sm text-[#8A3D33]">{error}</p>}
        <button type="submit" disabled={loading} className={actionClass}>{loading ? "Creating your account..." : "Create my account"}</button>
      </form>

    </SignupLayout>
  );
}
