import { useState, useEffect } from "react";
import GifItem from "./GifItem";
import {
  fetchTrendingGifs,
  fetchRandomGifs,
  searchGifs,
} from "../services/giphyApi.js";

function GifGrid({ searchTerm, isTrending }) {
  const [gifs, setGifs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [offset, setOffset] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchGifs = async () => {
      setLoading(true);
      setOffset(0);
      setGifs([]);
      setErrorMessage("");

      try {
        const response = searchTerm
          ? await searchGifs(searchTerm, 0)
          : isTrending
          ? await fetchTrendingGifs(0)
          : await fetchRandomGifs();
        setGifs(response.data ? response.data.data : response);
      } catch (error) {
        console.error("Error Fetching GIFs:", error);
        setErrorMessage(
          error.response?.status === 403
            ? "GIPHY rejected the API key. Check that your key is active and allowed for this domain."
            : "We couldn't reach GIPHY. Please try again in a moment."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchGifs();
  }, [searchTerm, isTrending]);

  const loadMoreGifs = async () => {
    setLoadingMore(true);
    const newOffset = offset + 20;

    try {
      const response = searchTerm
        ? await searchGifs(searchGifs, newOffset)
        : await fetchTrendingGifs(newOffset);
      setGifs((prevGifs) => [...prevGifs, ...response.data.data]);
      setOffset(newOffset);
    } catch (error) {
      console.error("Error fetching more gifs", error);
      setOffset(newOffset);
    } finally {
      setLoadingMore(false);
    }
  };
  if (loading)
    return (
      <div className="mx-auto flex min-h-[20rem] max-w-7xl flex-col items-center justify-center px-5 text-center">
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 rounded-full border-2 border-white/10" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-violet-400" />
        </div>
        <p className="mt-4 text-sm font-medium tracking-wide text-slate-400">Finding great GIFs...</p>
      </div>
    );

  if (errorMessage)
    return (
      <section className="border-t border-white/5 bg-[#0b0d16]/70 px-5 py-20 text-center sm:px-8">
        <div className="mx-auto max-w-lg rounded-3xl border border-rose-400/20 bg-rose-400/[0.07] p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-rose-300">Unable to load GIFs</p>
          <p className="mt-3 leading-7 text-slate-300">{errorMessage}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full border border-white/10 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/15"
          >
            Try again
          </button>
        </div>
      </section>
    );

  return (
    <section className="border-t border-white/5 bg-[#0b0d16]/70 px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto mb-7 flex max-w-7xl items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-400">Curated for you</p>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {searchTerm ? `Results for “${searchTerm}”` : isTrending ? "Trending right now" : "Fresh discoveries"}
          </h2>
        </div>
        <span className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-400 sm:block">
          {gifs.length} GIFs
        </span>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {gifs.map((gif, index) => (
          <GifItem key={`${gif.id || "gif"}-${index}`} gif={gif} />
        ))}
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl justify-center">
        <button
          className="group flex min-w-40 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-violet-500/10 disabled:cursor-wait disabled:opacity-60"
          onClick={loadMoreGifs}
          disabled={loadingMore}
        >
          {loadingMore ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white" />
              Loading
            </>
          ) : (
            <>
              Load more
              <span className="transition-transform group-hover:translate-y-0.5" aria-hidden="true">↓</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}

export default GifGrid;
