
"use client";

import { useMemo, useState } from "react";

const services = [
  { id: "website", name: "Website Development", icon: "🌐", base: 35000, days: 20 },
  { id: "mobile", name: "Mobile App Development", icon: "📱", base: 65000, days: 35 },
  { id: "ai", name: "AI Automation", icon: "🤖", base: 50000, days: 25 },
  { id: "software", name: "Custom Software", icon: "⚙️", base: 80000, days: 45 },
];

const levels = [
  { id: "basic", name: "Basic", multiplier: 1, days: 0, detail: "Essential functionality" },
  { id: "standard", name: "Standard", multiplier: 1.6, days: 10, detail: "More features and integrations" },
  { id: "advanced", name: "Advanced", multiplier: 2.4, days: 20, detail: "Complex workflows and customization" },
];

const features = [
  { id: "design", name: "Premium UI/UX design", price: 8000, days: 3 },
  { id: "dashboard", name: "Admin dashboard", price: 12000, days: 5 },
  { id: "payment", name: "Payment integration", price: 10000, days: 4 },
  { id: "analytics", name: "Analytics and reports", price: 9000, days: 4 },
  { id: "security", name: "Advanced security", price: 7000, days: 3 },
];

export default function Home() {
  const [service, setService] = useState("website");
  const [level, setLevel] = useState("standard");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["design"]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const estimate = useMemo(() => {
    const selectedService = services.find((s) => s.id === service)!;
    const selectedLevel = levels.find((l) => l.id === level)!;
    const extras = features.filter((f) => selectedFeatures.includes(f.id));
    const base = selectedService.base * selectedLevel.multiplier;
    const extraCost = extras.reduce((sum, f) => sum + f.price, 0);
    const days = selectedService.days + selectedLevel.days +
      extras.reduce((sum, f) => sum + f.days, 0);

    return {
      low: Math.round((base + extraCost) * 0.9),
      high: Math.round((base + extraCost) * 1.1),
      days,
    };
  }, [service, level, selectedFeatures]);

  function toggleFeature(id: string) {
    setSelectedFeatures((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  async function submitInquiry(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          message,
          service,
          complexity: level,
          features: selectedFeatures,
          estimatedBudget: `₹${estimate.low.toLocaleString("en-IN")} – ₹${estimate.high.toLocaleString("en-IN")}`,
          estimatedDays: estimate.days,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to submit inquiry");

      setStatus("success");
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f7f8] text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="text-2xl font-black tracking-tight text-[#087d78]">
            cynbit<span className="text-slate-900">.</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#estimator" className="hover:text-[#087d78]">Project estimator</a>
            <a href="#how-it-works" className="hover:text-[#087d78]">How it works</a>
            <a href="#contact" className="hover:text-[#087d78]">Contact</a>
          </nav>
          <a href="#estimator" className="rounded-full bg-[#087d78] px-5 py-3 text-sm font-semibold text-white hover:bg-[#066762]">
            Get an estimate ↗
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#092b35] px-6 py-20 text-white md:py-28">
        <div className="absolute -right-20 -top-28 h-96 w-96 rounded-full bg-teal-500/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <span className="inline-flex rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-teal-200">
              Plan your next big idea
            </span>
            <h1 className="mt-7 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Great ideas deserve a <span className="text-teal-300">clear plan.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Tell us what you want to build. Explore an indicative project budget
              and timeline in minutes, then share your requirements with our team.
            </p>
            <a href="#estimator" className="mt-9 inline-flex rounded-full bg-teal-400 px-7 py-4 font-bold text-[#092b35] transition hover:bg-teal-300">
              Calculate my project cost <span className="ml-3">→</span>
            </a>
            <p className="mt-5 text-xs text-slate-400">Quick estimate · No obligation · Takes about 2 minutes</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-2xl backdrop-blur">
            <p className="text-sm font-semibold text-teal-200">YOUR PROJECT, MADE CLEAR</p>
            <div className="mt-7 space-y-5">
              {[
                ["01", "Choose a service", "Tell us what you want to create"],
                ["02", "Customize your scope", "Select complexity and features"],
                ["03", "See your estimate", "Get an indicative budget and timeline"],
              ].map(([number, title, detail]) => (
                <div key={number} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-300/15 font-bold text-teal-200">{number}</div>
                  <div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm text-slate-400">{detail}</p></div>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl bg-[#0d4148] p-5">
              <p className="text-xs uppercase tracking-widest text-teal-200">Built around your goals</p>
              <p className="mt-2 text-xl font-semibold">A smarter way to start your project.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="estimator" className="mx-auto max-w-7xl scroll-mt-8 px-6 py-16 md:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#087d78]">Project cost calculator</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Let's shape your project.</h2>
          <p className="mt-3 leading-7 text-slate-600">Choose your requirements below to generate an instant indicative estimate.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-9 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-9">
            <div>
              <h3 className="text-lg font-bold">01. What would you like to build?</h3>
              <p className="mt-1 text-sm text-slate-500">Select the service that best matches your idea.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {services.map((item) => (
                  <button key={item.id} onClick={() => setService(item.id)}
                    className={`rounded-2xl border p-5 text-left transition ${service === item.id ? "border-[#087d78] bg-teal-50 ring-2 ring-teal-100" : "border-slate-200 hover:border-teal-300"}`}>
                    <span className="text-2xl">{item.icon}</span>
                    <span className="mt-3 block font-semibold">{item.name}</span>
                    <span className="mt-1 block text-xs text-slate-500">Starting from ₹{item.base.toLocaleString("en-IN")}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-8">
              <h3 className="text-lg font-bold">02. Choose project complexity</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {levels.map((item) => (
                  <button key={item.id} onClick={() => setLevel(item.id)}
                    className={`rounded-2xl border p-4 text-left transition ${level === item.id ? "border-[#087d78] bg-teal-50 ring-2 ring-teal-100" : "border-slate-200 hover:border-teal-300"}`}>
                    <span className="block font-semibold">{item.name}</span>
                    <span className="mt-2 block text-xs leading-5 text-slate-500">{item.detail}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-8">
              <h3 className="text-lg font-bold">03. Select additional features</h3>
              <p className="mt-1 text-sm text-slate-500">Choose any features you may need.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {features.map((item) => (
                  <label key={item.id} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 hover:border-teal-300">
                    <input type="checkbox" checked={selectedFeatures.includes(item.id)}
                      onChange={() => toggleFeature(item.id)} className="h-4 w-4 accent-[#087d78]" />
                    <span className="flex-1 text-sm font-medium">{item.name}</span>
                    <span className="text-xs text-slate-500">+₹{item.price.toLocaleString("en-IN")}</span>
                  </label>
                ))}
              </div>
            </div>

            <div id="contact" className="border-t border-slate-100 pt-8">
              <h3 className="text-lg font-bold">04. Share your requirements</h3>
              <p className="mt-1 text-sm text-slate-500">We'll use these details to follow up about your project.</p>
              <form onSubmit={submitInquiry} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-600" />
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-600" />
                </div>
                <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company name (optional)" className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-600" />
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3} placeholder="Tell us a little about your project..." className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-600" />
                <button disabled={loading} className="w-full rounded-xl bg-[#087d78] px-6 py-4 font-bold text-white transition hover:bg-[#066762] disabled:opacity-60">
                  {loading ? "Submitting..." : "Submit project inquiry →"}
                </button>
                {status === "success" && <p className="rounded-xl bg-green-50 p-4 text-sm text-green-800">Thank you! Your project inquiry has been received.</p>}
                {status && status !== "success" && <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{status}</p>}
              </form>
            </div>
          </div>

          <aside className="h-fit rounded-3xl bg-[#092b35] p-7 text-white shadow-xl lg:sticky lg:top-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-200">Your estimate</p>
            <h3 className="mt-2 text-2xl font-bold">Project summary</h3>
            <div className="mt-8 border-b border-white/15 pb-7">
              <p className="text-sm text-slate-300">Indicative project budget</p>
              <p className="mt-3 text-3xl font-bold text-teal-300">₹{estimate.low.toLocaleString("en-IN")}</p>
              <p className="mt-1 text-sm text-slate-300">to ₹{estimate.high.toLocaleString("en-IN")}</p>
            </div>
            <div className="mt-6 space-y-5">
              <div><p className="text-xs uppercase tracking-wider text-slate-400">Selected service</p><p className="mt-1 font-semibold">{services.find((s) => s.id === service)?.name}</p></div>
              <div><p className="text-xs uppercase tracking-wider text-slate-400">Complexity</p><p className="mt-1 font-semibold">{levels.find((l) => l.id === level)?.name}</p></div>
              <div><p className="text-xs uppercase tracking-wider text-slate-400">Additional features</p><p className="mt-1 font-semibold">{selectedFeatures.length} selected</p></div>
              <div className="rounded-2xl bg-white/10 p-5">
                <p className="text-sm text-slate-300">Estimated delivery time</p>
                <p className="mt-2 text-3xl font-bold">{estimate.days} days</p>
                <p className="mt-1 text-xs text-slate-400">Indicative timeline, subject to project review</p>
              </div>
            </div>
            <p className="mt-7 text-xs leading-5 text-slate-400">This calculator provides illustrative estimates for demonstration purposes only. Final pricing and timelines require a detailed project discussion.</p>
          </aside>
        </div>
      </section>

      <section id="how-it-works" className="bg-white px-6 py-14">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#087d78]">Simple process</p>
          <h2 className="mt-3 text-3xl font-bold">From idea to action.</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-500">A clear starting point for your next digital project.</p>
        </div>
      </section>

      <footer className="bg-[#061f27] px-6 py-8 text-center text-sm text-slate-400">
        <p><span className="font-bold text-teal-300">cynbit.</span> Project Estimator Prototype</p>
        <p className="mt-2">Built as a Full Stack Developer Intern assignment · 2026</p>
      </footer>
    </main>
  );
}
  