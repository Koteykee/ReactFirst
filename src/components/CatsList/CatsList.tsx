import { useEffect } from "react";
import { useCatStore } from "../../stores/catStore";

import { CatListItem } from "../CatListItem/CatListItem";
import styles from "./CatsList.module.css";

export const CatsList = () => {
  const { cats, fetchCatList, isLoading } = useCatStore();

  useEffect(() => {
    fetchCatList();
  }, [fetchCatList]);

  if (isLoading) return <div className={styles["loader"]}></div>;

  return (
    <div className={styles["cats-container"]}>
      <ul className={styles["cats-list"]}>
        {cats.map((cat) => (
          <li key={cat.id} className={styles["cat-list-item"]}>
            <CatListItem cat={cat} />
          </li>
        ))}
      </ul>
    </div>
  );
};
