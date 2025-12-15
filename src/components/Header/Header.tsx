import { Link } from "react-router-dom";
import "./Header.css";

import { Search } from "../Search/Search";
import { RandomCat } from "../RandomCat/RandomCat";

export const Header = () => {
  return (
    <>
      <nav className="nav">
        <Link to="/">
          <h1 className="nav-title">Cat Wiki</h1>
        </Link>
        <Search />
        <RandomCat />
      </nav>
    </>
  );
};
