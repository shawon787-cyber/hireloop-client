"use client";

import Image from "next/image";
import {
  BriefcaseBusiness,
  Building2,
  Users,
  Star,
} from "lucide-react";

const stats = [
  {
    id: 1,
    icon: BriefcaseBusiness,
    value: "50K",
    label: "Active Jobs",
  },
  {
    id: 2,
    icon: Building2,
    value: "12K",
    label: "Companies",
  },
  {
    id: 3,
    icon: Users,
    value: "2M",
    label: "Job Seekers",
  },
  {
    id: 4,
    icon: Star,
    value: "97%",
    label: "Satisfaction Rate",
  },
];

export default function GlobalStatsBanner() {
  return (
    <section className="relative overflow-hidden bg-black py-24">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/globe.png"
          alt="Globe"
          fill
          priority
          className="object-cover object-center opacity-70"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Purple Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.35),transparent_45%)]" />

      {/* Stars */}
      <div className="absolute inset-0">
        {[...Array(80)].map((_, i) => (
          <span
            key={i}
            className="absolute h-[2px] w-[2px] rounded-full bg-white/60"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-semibold leading-relaxed text-white md:text-4xl">
            Assisting over{" "}
            <span className="text-indigo-400">15,000</span> job seekers
            <br />
            find their dream positions.
          </h2>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-300 hover:border-indigo-500/40 hover:bg-white/[0.05]"
              >
                {/* Card Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative z-10">
                  <div className="mb-10 inline-flex rounded-lg border border-white/10 bg-white/5 p-2 text-white">
                    <Icon size={18} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-5xl font-bold tracking-tight text-white">
                    {item.value}
                  </h3>

                  <p className="mt-3 text-sm text-zinc-400">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}