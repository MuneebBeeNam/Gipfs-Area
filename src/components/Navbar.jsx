import AppLink from "./AppLink";

function Navbar() {
  return (
    <nav className="relative z-20 border-b border-white/5 bg-[#080a12]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <AppLink to="/" className="group flex items-center gap-3" aria-label="GifArea home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 shadow-lg shadow-violet-500/20 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M8 5h8M8 19h8M6 8v8M18 8v8M10 9l5 3-5 3V9Z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-xl font-black tracking-tight">GIF<span className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">AREA</span></span>
        </AppLink>

        <div className="flex items-center gap-2 sm:gap-4">
          <span className="hidden items-center gap-2 text-xs font-medium text-slate-400 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            Powered by GIPHY
          </span>
          <AppLink
            to="/about"
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
          >
            About
          </AppLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
