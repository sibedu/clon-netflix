import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`
        fixed top-0 z-1000 w-full
        flex items-center justify-between
        box-border
        text-zinc-50
        transition-all duration-200
        ${scrolled ? "bg-black/60 " : "bg-transparent"}
      `}
    >
      <Link to="/" className="transition-all duration-200">
        <h1
          className="
            ml-10
            text-[35px]
            font-greek
            text-[firebrick]
          "
        >
          Netsy
        </h1>
      </Link>

      <ul className="flex items-center gap-2 p-2 ">
        <li className="list-none">
          <Link
            to="search"
            className="
              inline-block m-1 p-1.5
              text-white text-xs
              transition-all duration-200
              hover:text-[firebrick]
            "
          >
            <FaSearch />
          </Link>
        </li>

        {["Inicio", "Categoria", "Populares"].map((item) => (
          <li key={item} className="list-none">
            <Link
              to="/"
              className="
                inline-block m-1 p-[5px]
                text-white text-xs
                transition-all duration-200
                hover:text-[firebrick]
              "
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
