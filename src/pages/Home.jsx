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
    <div className="h-screen">
      <header>
        <Navbar />
      </header>
      <main>
        <SearchBar onSearch={handleSearch} onTrending={handleTrending} />
        <GifGrid searchTerm={searchTerm} isTrending={isTrending} />
      </main>
    </div>
  );
}

export default Home;
