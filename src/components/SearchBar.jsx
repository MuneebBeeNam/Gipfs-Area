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
    <div className="mt-1 p-2 flex items-center justify-center bg-teal-700 gap-2 text-2xl">
      <div className="w-full h-20 flex items-center justify-center ">
        <form
          onSubmit={handleFormSubmit}
          className="p-5 w-9/12 flex justify-center gap-5"
        >
          <input
            onChange={handleChange}
            value={searchQuery}
            className="p-5 w-6/12 text-center text-2xl text-slate-600 rounded-full border-none focus-within:outline-none bg-slate-300"
            type="text"
            placeholder="Search..."
          />
          <button
            type="submit"
            className="px-3 border rounded-3xl bg-slate-300 text-slate-600"
          >
            Search
          </button>
        </form>
      </div>
      <div>
        <button
          onClick={onTrending}
          className="ml-4 border rounded-xl bg-slate-300 text-slate-600 p-2"
        >
          Trending Gifs
        </button>
      </div>
    </div>
  );
}

export default SearchBar;
