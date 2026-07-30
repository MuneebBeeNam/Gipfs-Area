import { useState } from "react";

function SearchBar({ onSearch, onTrending }) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleFormSubmit = (event) => {
    event.preventDefault();
    onSearch(searchQuery);
    setSearchQuery("");
  };

  const handleChange = (event) => {
    setSearchQuery(event.target.value);
  };

  return (
    <section className="px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-violet-300">
          <span className="text-base leading-none">✦</span>
          Find the perfect reaction
        </div>
        <h1 className="text-balance text-4xl font-black tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
          Say it better with a
          <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
            brilliant GIF.
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
          Search millions of moments, reactions, and memes—or see what the internet is loving right now.
        </p>

        <form
          onSubmit={handleFormSubmit}
          className="mx-auto mt-9 flex max-w-3xl flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-2 shadow-2xl shadow-violet-950/30 backdrop-blur-xl sm:flex-row sm:rounded-full"
        >
          <label className="flex min-w-0 flex-1 items-center gap-3 px-4">
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
            <span className="sr-only">Search GIFs</span>
            <input
              onChange={handleChange}
              value={searchQuery}
              className="h-12 w-full bg-transparent text-base text-white outline-none placeholder:text-slate-500 sm:h-14 sm:text-lg"
              type="text"
              placeholder="Search reactions, moods, artists..."
            />
          </label>
          <button
            type="submit"
            className="h-12 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-7 text-sm font-bold text-white shadow-lg shadow-violet-600/20 transition hover:brightness-110 active:scale-[0.98] sm:h-14 sm:rounded-full"
          >
            Search GIFs
          </button>
        </form>

        <button
          onClick={onTrending}
          className="group mx-auto mt-5 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-orange-400 transition-transform group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M13 2S6 8 6 14a6 6 0 0 0 12 0c0-2-1-4-3-6 0 3-2 4-2 4 1-5 0-8 0-10Z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Explore trending GIFs
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}

export default SearchBar;
