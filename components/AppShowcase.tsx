const apps = [
  {
    name: "TaskMaster Pro",
    category: "Productivity",
    description: "Organize your life with the ultimate task management solution.",
    tag: "real-time planner",
    stats: "81% adoption"
  },
  {
    name: "FitLife Tracker",
    category: "Health & Fitness",
    description: "Track your workouts, nutrition, and progress in one place.",
    tag: "bio-kinetic AI",
    stats: "12M+ sessions"
  },
  {
    name: "BudgetBuddy",
    category: "Finance",
    description: "Take control of your finances with smart budgeting tools.",
    tag: "autonomous advisor",
    stats: "92% satisfaction"
  },
];

export default function AppShowcase() {
  return (
    <section id="showcase" className="relative overflow-hidden bg-[#04050b] py-14 sm:py-16 lg:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -top-20 left-0 h-[260px] w-[260px] rounded-full bg-gradient-to-br from-violet-600/30 to-fuchsia-500/20 blur-[140px]" />
        <div className="absolute top-20 right-[-10%] h-[360px] w-[360px] rounded-full bg-gradient-to-bl from-cyan-500/30 to-blue-700/0 blur-[200px]" />
        <div className="absolute bottom-0 left-1/2 h-[220px] w-[220px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-amber-500/30 to-orange-500/10 blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-screen-xl px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="max-w-3xl text-center lg:mx-auto">
          <p className="text-xs uppercase tracking-[0.5em] text-white/50">studio releases</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Experimental launches that shape the future
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/70">
            Each project blends cinematic visuals, tactile interactions, and precise engineering so that every screen feels like an event.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid gap-6 sm:gap-8 md:grid-cols-2 xl:grid-cols-3">
          {apps.map((app, index) => (
            <article
              key={app.name}
              className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] border border-white/10 bg-gradient-to-b from-white/10 via-white/0 to-transparent p-5 sm:p-6 shadow-[0_30px_90px_rgba(5,7,12,0.8)] transition duration-500 hover:-translate-y-2"
            >
              <div className="absolute inset-x-4 top-6 h-1 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 opacity-50 blur-xl" />
              <div className="relative space-y-4">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-white/40">
                  <span>{app.category}</span>
                  <span>{(index + 1).toString().padStart(2, "0")}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">{app.name}</h3>
                <p className="text-sm text-white/70">{app.description}</p>
                <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-white">
                  <span className="rounded-full border border-white/40 px-3 py-1 text-white/80">{app.tag}</span>
                  <span className="text-xs uppercase tracking-[0.3em] text-white/50">{app.stats}</span>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.4em] text-white/60">
                <span>live textures</span>
                <span>pulse {index * 7 + 10}%</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
