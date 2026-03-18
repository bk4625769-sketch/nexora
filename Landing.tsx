import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Zap, Target, Clock, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#0f1115] text-white font-sans selection:bg-[#2f80ff]/30 p-10">
      <div className="max-w-4xl mx-auto space-y-16">
        <section className="space-y-6">
          <h1 className="text-5xl font-bold tracking-tight">
            Professional Product <span className="text-[#2f80ff]">Descriptions. Instantly.</span>
          </h1>
          <p className="text-xl text-white/60 max-w-2xl">
            AI-powered descriptions designed for new e-commerce sellers who want to sell smarter and look professional.
          </p>
          <Link href="/generator">
            <Button className="bg-[#2f80ff] hover:bg-[#2f80ff]/90 text-white px-8 py-6 text-lg rounded-md">
              Start Free
            </Button>
          </Link>
        </section>

        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Writing product descriptions is harder than it looks.</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg text-white/70">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#2f80ff] rounded-full" />
              Don’t know what to write
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#2f80ff] rounded-full" />
              Sound unprofessional
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#2f80ff] rounded-full" />
              Waste hours editing
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#2f80ff] rounded-full" />
              Struggle to explain benefits
            </li>
          </ul>
          <p className="text-xl font-medium text-[#2f80ff]">Bad descriptions reduce trust.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-3xl font-bold">Meet Nexora.</h2>
          <p className="text-xl text-white/80 leading-relaxed">
            Nexora generates clear, persuasive, and professional product descriptions in seconds.
          </p>
          <p className="text-lg">
            <strong className="text-white">Built for:</strong> Amazon sellers, Shopify stores, Etsy shops, Social commerce
          </p>
          <p className="text-white/40 italic">No copywriting skills needed.</p>
        </section>

        <section className="space-y-8 pb-20">
          <h2 className="text-3xl font-bold">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: "Enter product name & features", icon: <Target className="w-6 h-6" /> },
              { title: "Select platform & tone", icon: <Zap className="w-6 h-6" /> },
              { title: "Generate description", icon: <Clock className="w-6 h-6" /> },
              { title: "Copy & publish", icon: <CheckCircle2 className="w-6 h-6" /> }
            ].map((step, i) => (
              <div key={i} className="space-y-4">
                <div className="w-12 h-12 bg-[#2f80ff] rounded-lg flex items-center justify-center">
                  {step.icon}
                </div>
                <div className="text-white/40 text-sm font-bold uppercase tracking-wider">Step 0{i+1}</div>
                <h3 className="text-lg font-semibold">{step.title}</h3>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
