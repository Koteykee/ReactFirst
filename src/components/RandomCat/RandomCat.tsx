import { Link } from "react-router-dom";

import styles from "./RandomCat.module.css";

export const RandomCat = () => {
  return (
    <Link to="/cat/random">
      <h2 className={styles["random-cat"]}>Random Cat</h2>
    </Link>
  );
};
