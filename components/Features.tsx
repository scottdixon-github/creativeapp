import { Globe, Shield, Smartphone, Zap } from "lucide-react";

const features = [
  {
    Icon: Zap,
    title: "Lightning Fast",
    description:
      "Optimized render paths and instant responses keep every tap feeling alive.",
    gradient: "from-fuchsia-500/60 via-purple-500/40 to-cyan-500/60",
  },
  {
    Icon: Shield,
    title: "Secure & Private",
    description:
      "End-to-end encryption, on-device safeguards, and immutable logs protect every interaction.",
    gradient: "from-sky-500/60 via-blue-500/40 to-indigo-500/60",
  },
  {
    Icon: Smartphone,
    title: "Native Experience",
    description:
      "Blended UI kits adapt automatically to device gestures, vibes, and density.",
    gradient: "from-emerald-500/60 via-lime-500/40 to-teal-500/60",
  },
  {
    Icon: Globe,
    title: "Global Reach",
    description:
      "Async data planes and translation workflows unlock new markets in hours, not months.",
    gradient: "from-rose-500/60 via-orange-500/40 to-amber-500/60",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative bg-slate-950 py-14 sm:py-16 lg:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute top-[-120px] left-1/3 h-[320px] w-[320px] -translate-x-3/4 rounded-full bg-purple-600 blur-[140px]" />
        <div className="absolute bottom-[-80px] right-0 h-[340px] w-[340px] rounded-full bg-cyan-500/20 blur-[180px]" />
      </div>

      <div className="relative z-10 max-w-screen-xl px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="max-w-3xl mx-auto mb-10 sm:mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.5em] text-white/60">signatures</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Interfaces engineered for mood and momentum
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Each feature is a synthesis of research, playtesting, and bold experimentation—no templates, just outstanding performance.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${feature.gradient} p-5 sm:p-6 shadow-[0_25px_80px_rgba(15,23,42,0.6)] transition duration-500 hover:scale-[1.01]`}
            >
              <div className="absolute -top-8 right-6 h-24 w-24 rounded-full bg-white/5 blur-3xl" />
              <div className="relative flex items-start gap-4">
                <div className="rounded-2xl border border-white/20 bg-white/10 p-3 text-white/90 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
                  <feature.Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm text-white/80">{feature.description}</p>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.5em] text-white/60">
                <span>Live POV</span>
                <span>{index + 1}/4</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
