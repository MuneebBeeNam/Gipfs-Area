import AppLink from "../components/AppLink";

const features = [
  {
    number: "01",
    title: "Search anything",
    description: "Turn a word, mood, or inside joke into the perfect visual response in seconds.",
  },
  {
    number: "02",
    title: "Catch the moment",
    description: "Explore the GIFs people are sharing right now with an always-fresh trending feed.",
  },
  {
    number: "03",
    title: "Discover freely",
    description: "Open the app to a spontaneous collection and find something you did not expect.",
  },
];

function About() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080a12] text-white">
      <div className="pointer-events-none absolute left-[-10rem] top-24 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-8rem] top-[-5rem] h-80 w-80 rounded-full bg-cyan-500/10 blur-[100px]" />

      <nav className="relative z-10 border-b border-white/5 bg-[#080a12]/70 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <AppLink to="/" className="group flex items-center gap-3" aria-label="GifArea home">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 shadow-lg shadow-violet-500/20 transition-transform duration-300 group-hover:rotate-3">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M8 5h8M8 19h8M6 8v8M18 8v8M10 9l5 3-5 3V9Z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="text-xl font-black tracking-tight">GIF<span className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">AREA</span></span>
          </AppLink>
          <AppLink to="/" className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/10">
            <span aria-hidden="true">←</span> Back home
          </AppLink>
        </div>
      </nav>

      <main className="relative z-[1] mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        <section className="max-w-4xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-violet-400">About GifArea</p>
          <h1 className="text-5xl font-black leading-[0.98] tracking-[-0.05em] sm:text-7xl lg:text-8xl">
            Every feeling has
            <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">a perfect GIF.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-400 sm:text-xl">
            GifArea is a fast, focused way to find the right reaction for every conversation. Search millions of moments, browse what is trending, or let discovery surprise you.
          </p>
        </section>

        <section className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-2xl shadow-black/20 sm:mt-24 md:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.number} className="group bg-[#0e101a] p-7 transition hover:bg-[#131622] sm:p-9">
              <div className="mb-12 flex items-center justify-between">
                <span className="text-sm font-black text-violet-400">{feature.number}</span>
                <span className="h-px w-10 bg-white/10 transition-all duration-300 group-hover:w-16 group-hover:bg-violet-400" />
              </div>
              <h2 className="text-xl font-bold tracking-tight">{feature.title}</h2>
              <p className="mt-3 leading-7 text-slate-400">{feature.description}</p>
            </article>
          ))}
        </section>

        <section className="mt-16 flex flex-col items-start justify-between gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-7 sm:p-10 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">Ready when words are not enough?</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Go find your next favorite GIF.</h2>
          </div>
          <AppLink to="/" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-6 py-3 text-sm font-bold shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:brightness-110">
            Start exploring <span aria-hidden="true">→</span>
          </AppLink>
        </section>
      </main>

      <footer className="relative z-[1] border-t border-white/5 px-5 py-8 text-center text-sm text-slate-500">
        Built with React, Tailwind CSS, and the GIPHY API.
      </footer>
    </div>
  );
}

export default About;
