function GifItem({ gif }) {
  return (
    <article className="animate-fade-up group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-xl shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-2xl hover:shadow-violet-950/20">
      <img
        src={gif.images.fixed_height.url}
        alt={gif.title}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-4 pb-4 pt-12 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
        <p className="truncate text-sm font-semibold text-white">{gif.title || "Untitled GIF"}</p>
        <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-violet-300">GIF</p>
      </div>
    </article>
  );
}

export default GifItem;
