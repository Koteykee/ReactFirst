import { useEffect, useState } from "react";
import { CatListItem } from "../CatListItem/CatListItem";
import styles from "./CatsList.module.css";
import { getCatList } from "../../api/api";
import type { Cat } from "../../types/cat.type";

export const CatsList = () => {
  const [cats, setCats] = useState<Cat[]>([]);

  useEffect(() => {
    const fetchCatList = async () => {
      try {
        const response = await getCatList();
        setCats(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCatList();
  }, []);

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
