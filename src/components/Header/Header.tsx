import { Link } from "react-router-dom";
import styles from "./Header.module.css";

import { Search } from "../Search/Search";
import { RandomCat } from "../RandomCat/RandomCat";

export const Header = () => {
  return (
    <nav className={styles["nav"]}>
      <Link to="/">
        <h1 className={styles["nav-title"]}>Cat Wiki</h1>
      </Link>
      <Search />
      <RandomCat />
    </nav>
  );
};
