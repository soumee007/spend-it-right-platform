"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight, BarChart3, Bot, CheckCircle2, ChevronDown, CircleDollarSign,
  Gauge, Layers3, Menu, Sparkles, Users, X,
} from "lucide-react";
import { recommendCreators, type Creator } from "@/lib/decision-engine";

const creators: Creator[] = [
  { id:"c1", name:"Creator A", platform:"Instagram", niche:"Sunscreen education", followers:184000, averageViews:72000, engagementRate:4.8, cost:220000, dataQuality:"complete" },
  { id:"c2", name:"Creator B", platform:"YouTube", niche:"College skincare", followers:92000, averageViews:51000, engagementRate:6.2, cost:180000, dataQuality:"complete" },
  { id:"c3", name:"Creator C", platform:"Instagram", niche:"Outdoor lifestyle", followers:61000, averageViews:34000, engagementRate:5.1, cost:120000, dataQuality:"partial" },
  { id:"c4", name:"Creator D", platform:"YouTube", niche:"Beauty tutorials", followers:138000, averageViews:64000, engagementRate:3.9, cost:250000, dataQuality:"complete" },
];

const formatINR = (value:number) => "₹" + new Intl.NumberFormat("en-IN").format(value);

export default function Home() {
  const [budget, setBudget] = useState(1000000);
  const [brief, setBrief] = useState("Launch a sunscreen campaign for college students in India.");
  const [selected, setSelected] = useState("c1");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const result = useMemo(() => recommendCreators(creators, budget), [budget]);
  const reach = result.recommendations.reduce((sum, item) => sum + item.predictedReach, 0);
  const engagement = result.recommendations.reduce((sum, item) => sum + item.predictedEngagement, 0);
  const selectedCreator = creators.find(c => c.id === selected)!;

  const generate = () => {
    setNotice(brief.trim() ? "Campaign strategy generated from the current brief and demo creator dataset." : "Enter a campaign brief first.");
  };

  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
          <a href="#" className="flex items-center gap-3 font-bold">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-electric to-blossom"><Sparkles size={20}/></span>
            Spend It Right
          </a>
          <nav className="hidden items-center gap-7 text-sm text-slate-400 md:flex">
            <a href="#studio" className="hover:text-white">Campaign Studio</a>
            <a href="#intelligence" className="hover:text-white">Intelligence</a>
            <a href="#agents" className="hover:text-white">Agents</a>
          </nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden"><Menu/></button>
        </div>
        {menuOpen && <nav className="border-t border-white/10 px-5 py-4 md:hidden"><a href="#studio">Campaign Studio</a></nav>}
      </header>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-16 lg:grid-cols-[1.15fr_.85fr] lg:pt-24">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[.22em] text-mint">AI-native campaign command center</p>
          <h1 className="max-w-3xl text-5xl font-black leading-[.98] tracking-tight sm:text-7xl">Every rupee.<br/><span className="gradient-text">Smarter decisions.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-400">Plan creator campaigns with explainable scores, budget optimization and transparent decision traces.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#studio" className="rounded-xl bg-electric px-5 py-3 font-semibold text-white shadow-lg shadow-electric/20">Create a campaign <ArrowRight className="ml-2 inline" size={18}/></a>
            <a href="#intelligence" className="rounded-xl border border-white/15 px-5 py-3 font-semibold">Explore intelligence</a>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 text-sm text-slate-400">
            <div><b className="block text-xl text-white">3</b> specialist agents</div>
            <div><b className="block text-xl text-white">4</b> demo creators</div>
            <div><b className="block text-xl text-white">100%</b> transparent trace</div>
          </div>
        </div>
        <div className="glass relative overflow-hidden rounded-3xl">
          <img
            src="/influencer-marketing.jpg"
            alt="Illustration of a team planning influencer marketing campaigns"
            className="h-full min-h-[430px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent"/>
          <div className="absolute bottom-0 left-0 right-0 p-7">
            <div className="flex items-center justify-between"><span className="text-sm text-slate-400">Current campaign</span><span className="rounded-full bg-mint/10 px-3 py-1 text-xs font-bold text-mint">Demo data</span></div>
            <h2 className="mt-5 text-2xl font-bold">Sunscreen launch</h2>
            <p className="mt-2 text-slate-400">College students · India · Instagram + YouTube</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <Stat label="Budget" value={formatINR(budget)} icon={<CircleDollarSign/>}/>
              <Stat label="Predicted reach" value={reach.toLocaleString("en-IN")} icon={<Users/>}/>
              <Stat label="Engagement" value={engagement.toLocaleString("en-IN")} icon={<Gauge/>}/>
              <Stat label="Utilization" value={`${Math.round((result.totalCost/budget)*100)}%`} icon={<BarChart3/>}/>
            </div>
          </div>
        </div>
      </section>

      <section id="studio" className="border-y border-white/10 bg-black/10 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle eyebrow="Campaign Studio" title="Turn a goal into a plan." text="Describe the campaign, set the budget and generate a transparent allocation."/>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
            <div className="glass rounded-2xl p-6">
              <label className="text-sm font-semibold">Campaign brief</label>
              <textarea value={brief} onChange={e=>setBrief(e.target.value)} className="mt-3 min-h-32 w-full resize-none rounded-xl border border-white/10 bg-white/5 p-4 outline-none focus:border-electric" placeholder="Describe the campaign goal..."/>
              <label className="mt-6 block text-sm font-semibold">Campaign budget</label>
              <input type="range" min="300000" max="1500000" step="50000" value={budget} onChange={e=>setBudget(Number(e.target.value))} className="mt-4 w-full accent-electric"/>
              <div className="mt-2 flex justify-between text-sm text-slate-400"><span>₹3L</span><b className="text-white">{formatINR(budget)}</b><span>₹15L</span></div>
              <button onClick={generate} className="mt-7 w-full rounded-xl bg-gradient-to-r from-electric to-indigo-500 py-3 font-bold">Generate strategy</button>
              {notice && <p className="mt-4 flex gap-2 text-sm text-mint"><CheckCircle2 size={18}/>{notice}</p>}
            </div>
            <div className="glass rounded-2xl p-6">
              <h3 className="text-xl font-bold">Recommended allocation</h3>
              <p className="mt-2 text-sm text-slate-400">Deterministic demo optimization · not a real-world prediction</p>
              <div className="mt-6 space-y-4">
                {result.recommendations.map(item => (
                  <button key={item.creatorId} onClick={()=>setSelected(item.creatorId)} className={`w-full rounded-xl border p-4 text-left ${selected===item.creatorId?"border-electric bg-electric/10":"border-white/10"}`}>
                    <div className="flex items-center justify-between"><b>{item.name}</b><span className="text-mint">{formatINR(item.allocation)}</span></div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-gradient-to-r from-electric to-blossom" style={{width:`${item.score}%`}}/></div>
                    <p className="mt-2 text-xs text-slate-400">Score {item.score} · {item.reason}</p>
                  </button>
                ))}
              </div>
              <div className="mt-5 flex justify-between border-t border-white/10 pt-4 text-sm"><span className="text-slate-400">Remaining budget</span><b>{formatINR(result.remaining)}</b></div>
            </div>
          </div>
        </div>
      </section>

      <section id="intelligence" className="py-20">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle eyebrow="Influencer Intelligence" title="Compare creators with evidence." text="Demo profiles make the workflow usable without pretending a social-media API is connected."/>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {creators.map(c => (
              <article key={c.id} className="glass rounded-2xl p-5">
                <div className="flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl bg-electric/15 text-electric"><Users/></span><span className="text-xs text-slate-400">{c.platform}</span></div>
                <h3 className="mt-5 text-lg font-bold">{c.name}</h3><p className="text-sm text-slate-400">{c.niche}</p>
                <dl className="mt-5 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-slate-500">Followers</dt><dd>{c.followers.toLocaleString("en-IN")}</dd></div><div><dt className="text-slate-500">Views</dt><dd>{c.averageViews.toLocaleString("en-IN")}</dd></div><div><dt className="text-slate-500">Engagement</dt><dd>{c.engagementRate}%</dd></div><div><dt className="text-slate-500">Cost</dt><dd>{formatINR(c.cost)}</dd></div></dl>
                <button onClick={()=>setSelected(c.id)} className="mt-5 w-full rounded-lg border border-white/10 py-2 text-sm">Compare</button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="agents" className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle eyebrow="Three-agent system" title="One plan. Visible reasoning." text="These are deterministic TypeScript services today—not autonomous AI claims."/>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["Creator Intelligence","Audience fit, historical performance and data quality.",Bot],
              ["Budget Optimizer","Constraint-aware allocation and alternative comparisons.",CircleDollarSign],
              ["Campaign Risk","Uncertainty, concentration and incomplete-data signals.",Layers3],
            ].map(([title,text,Icon]) => {
              const AgentIcon = Icon as typeof Bot;
              return (
                <article key={title as string} className="glass rounded-2xl p-6">
                  <AgentIcon className="text-electric"/>
                  <h3 className="mt-5 text-xl font-bold">{title as string}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{text as string}</p>
                </article>
              );
            })}
          </div>
          <div className="glass mt-6 rounded-2xl p-6">
            <h3 className="font-bold">Decision trace</h3>
            <div className="mt-5 flex flex-wrap gap-3">{result.trace.map(step => <span key={step} className="rounded-full bg-white/5 px-3 py-2 text-sm text-slate-300">{step}</span>)}</div>
            <p className="mt-5 text-sm text-slate-400">Selected for comparison: <b className="text-white">{selectedCreator.name}</b> · {selectedCreator.niche}</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-sm text-slate-500"><div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-5"><span>Spend It Right · Developed by Soumee Maity</span><span>Demo data · No live social API connected</span></div></footer>
    </main>
  );
}

function Stat({label,value,icon}:{label:string;value:string;icon:React.ReactNode}) {
  return <div className="rounded-xl border border-white/10 bg-white/[.035] p-4"><span className="text-electric">{icon}</span><p className="mt-3 text-xs text-slate-400">{label}</p><b className="mt-1 block text-lg">{value}</b></div>;
}

function SectionTitle({eyebrow,title,text}:{eyebrow:string;title:string;text:string}) {
  return <div><p className="text-xs font-bold uppercase tracking-[.2em] text-mint">{eyebrow}</p><h2 className="mt-3 text-4xl font-black tracking-tight">{title}</h2><p className="mt-4 max-w-2xl text-slate-400">{text}</p></div>;
}
