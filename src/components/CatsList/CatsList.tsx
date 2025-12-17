import { useEffect, useState } from "react";
import { useCatStore } from "../../stores/catStore";

import { CatListItem } from "../CatListItem/CatListItem";
import type { Cat } from "../../types/cat.type";
import styles from "./CatsList.module.css";

export const CatsList = () => {
  const [cats, setCats] = useState<Cat[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const { fetchCatList } = useCatStore();

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const data = await fetchCatList();
        setCats(data);
      } catch (error) {
        console.error("Failed to load cats:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  if (isLoading) return <div className={styles["loader"]}></div>;
  if (!cats) return <p>Cats not found.</p>;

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
