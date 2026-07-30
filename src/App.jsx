import { useEffect, useState } from "react";
import Home from "./pages/Home";
import About from "./pages/About";

function App() {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const handleNavigation = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", handleNavigation);
    return () => window.removeEventListener("popstate", handleNavigation);
  }, []);

  return pathname === "/about" ? <About /> : <Home />;
}

export default App;
