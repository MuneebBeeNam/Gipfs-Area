function GifItem({ gif }) {
  return (
    <div className="gif-item rounded-lg shadow-lg">
      <img
        src={gif.images.fixed_height.url}
        alt={gif.title}
        className="w-full h-auto rounded-lg shadow-lg"
      />
    </div>
  );
}

export default GifItem;
