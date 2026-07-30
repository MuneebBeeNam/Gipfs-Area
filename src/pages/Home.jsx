import { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import SearchBar from "../components/SearchBar.jsx";
import GifGrid from "../components/GifGrid.jsx";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isTrending, setIsTrending] = useState(false);

  const handleSearch = (term) => {
    setSearchTerm(term);
    setIsTrending(false);
  };

  const handleTrending = () => {
    setIsTrending(true);
  };

  return (
    <div className="min-h-screen overflow-x-hidden text-white">
      <header>
        <Navbar />
      </header>
      <main className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] overflow-hidden">
          <div className="absolute left-1/2 top-[-18rem] h-[34rem] w-[48rem] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />
        </div>
        <SearchBar onSearch={handleSearch} onTrending={handleTrending} />
        <GifGrid searchTerm={searchTerm} isTrending={isTrending} />
      </main>
    </div>
  );
}

export default Home;
