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

  useEffect(() => {
    const fetchGifs = async () => {
      setLoading(true);
      setOffset(0);
      setGifs([]);

      try {
        const response = searchTerm
          ? await searchGifs(searchTerm, 0)
          : isTrending
          ? await fetchTrendingGifs(0)
          : await fetchRandomGifs();
        setGifs(response.data ? response.data.data : response);
      } catch (error) {
        console.error("Error Fetching GIFs:", error);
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
  if (loading) return <p className="w-full h-full text-center"> LOADING...</p>;

  return (
    <div className="bg-stone-400 h-screen w-full">
      <div className="grid grid-cols-3 gap-4 p-4">
        {gifs.map((gif) => (
          <GifItem key={gif.id} gif={gif} />
        ))}
      </div>
      <div className="flex justify-center my-4">
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded"
          onClick={loadMoreGifs}
          disabled={loadingMore}
        >
          {loadingMore ? "Loading" : "Load More"}
        </button>
      </div>
    </div>
  );
}

export default GifGrid;
