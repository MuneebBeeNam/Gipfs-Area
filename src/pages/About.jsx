import { Link } from "react-router-dom";

function About() {
  return (
    <div>
      <nav className="bg-slate-800 text-white px-10 py-5 flex justify-between">
        <div className="font-bold text-xl">GifArea</div>
        <div className="underline text-xl">
          <Link to="/">Home</Link>
        </div>
      </nav>
      <div className="w-full h-screen text-center bg-slate-400 flex-col items-center justify-center text-4xl md:text-3xl lg:text-4xl overflow-hidden">
        <h1 className="font-bold underline py-3">About this App</h1>
        <p className="text-left">
          Welcome to our GIF Search App, your go-to destination for finding the
          perfect GIFs to express yourself! Whether you're searching for
          something specific, keeping up with the latest trending GIFs, or just
          in the mood for some random fun, our app has you covered. With a
          user-friendly interface, this app allows you to: Search for GIFs:
          Simply enter your desired term, and our app will fetch a variety of
          GIFs matching your query. Explore Trending GIFs: Stay updated with the
          latest trends by viewing the top trending GIFs. Discover Random GIFs:
          Not sure what you're looking for? Enjoy a surprise with random GIFs on
          the homepage. Load More Content: Dive deeper by loading more GIFs with
          the click of a button, ensuring you never run out of options. Built
          using modern technologies like React.js and Tailwind CSS, this app
          offers a seamless and responsive experience across all devices.
          Explore, share, and enjoy the world of GIFs with just a few clicks!
        </p>
      </div>
    </div>
  );
}

export default About;
