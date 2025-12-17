import { Link } from "react-router-dom";

import styles from "./Search.module.css";
// import { useState } from "react";

export const Search = () => {
  // const [searchQuery, setSearchQuery] = useState<string>("");

  return (
    <div className={styles["search-wrapper"]}>
      <input
        type="text"
        className={styles["search"]}
        placeholder="Search for a cat breed"
      />
      <ul className={styles["cats-container"]}>
        <p className={styles["error"]}>
          Sorry, something went wrong, please try again.
        </p>
        <p className={styles["error"]}>No results found.</p>
        <div>
          <li className={styles["cat"]}>
            <Link to="/cat/id"></Link>
          </li>
        </div>
      </ul>
    </div>
  );
};
