import { Link } from "react-router-dom";
import styles from "./CatListItem.module.css";
import type { Cat } from "../../types/cat.type";

interface CatListItemProps {
  cat: Cat;
}

export const CatListItem = ({ cat }: CatListItemProps) => {
  return (
    <div className={styles["cat-list-item"]}>
      <div className={styles["cat-img-wrapper"]}>
        <img
          src={cat.url}
          className={`${styles["cat-img"]} ${styles.preview}`}
        />
        <img src={cat.url} className={`${styles["cat-img"]} ${styles.full}`} />
      </div>
      <Link to={`/cat/${cat.id}`}>
        <p className={styles["cat-name"]}>{cat.breeds[0].name}</p>
      </Link>
    </div>
  );
};
