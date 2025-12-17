import { useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useCatStore } from "../../stores/catStore";

import { BreedChars } from "../BreedChars/BreedChars";
import styles from "./CatPage.module.css";

export const CatPage = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();

  const { cat, fetchRandomCat, fetchCatPage, setCatId, isLoading } =
    useCatStore();

  useEffect(() => {
    if (!id) return;

    if (id === "random") {
      fetchRandomCat();
    } else {
      setCatId(id);
      fetchCatPage();
    }
  }, [id, location.key, fetchRandomCat, fetchCatPage, setCatId]);

  if (!cat && isLoading)
    return <div className={styles["loader"]}>Loading cat...</div>;

  if (!cat)
    return (
      <div className={styles["cat"]}>
        <h2 className={styles["cat-name"]}>Cat not found.</h2>
      </div>
    );

  return (
    <div
      className={`${styles["cat"]} ${isLoading ? styles["loading-fade"] : ""}`}
    >
      {isLoading && (
        <div className={styles["spinner-overlay"]}>Loading cat...</div>
      )}
      <h2 className={styles["cat-name"]}>{cat.breeds[0].name}</h2>
      <hr className={styles["line"]} />
      <div className={styles["cat-container"]}>
        <div>
          <div className={styles["description"]}>
            <p className={styles["text"]}>{cat.breeds[0].description}</p>
          </div>
          <div>
            <BreedChars breed={cat.breeds[0]} />
          </div>
          {(cat.breeds[0].vetstreet_url || cat.breeds[0].vcahospitals_url) && (
            <div className={styles["links-container"]}>
              <hr className={styles["line"]} />
              <p className={styles["text"]}>
                Click below if you want to know even more about this breed!
              </p>
              <hr className={styles["line"]} />

              {cat.breeds[0].vetstreet_url && (
                <>
                  <a
                    href={cat.breeds[0].vetstreet_url}
                    target="_blank"
                    rel="noreferrer"
                    className={styles["link"]}
                  >
                    Vetstreet
                  </a>
                  <br />
                </>
              )}

              {cat.breeds[0].vcahospitals_url && (
                <a
                  href={cat.breeds[0].vcahospitals_url}
                  target="_blank"
                  rel="noreferrer"
                  className={styles["link"]}
                >
                  Vcahospitals
                </a>
              )}
            </div>
          )}
        </div>
        <div>
          <img src={cat.url} alt="Cat Photo" className={styles["cat-img"]} />
          <p className={styles["text"]}>
            Temperament: {cat.breeds[0].temperament}
          </p>
          <p className={styles["text"]}>Origin: {cat.breeds[0].origin}</p>
          <p className={styles["text"]}>
            Weight: {cat.breeds[0].weight.metric} kg
          </p>
          <p className={styles["text"]}>
            Life span: {cat.breeds[0].life_span} years
          </p>
        </div>
      </div>
    </div>
  );
};
