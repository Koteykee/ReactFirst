import { useRef, useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { useCatStore } from "../../stores/catStore";

import styles from "./Search.module.css";
import type { Cat } from "../../types/cat.type";

export const Search = () => {
  const [cats, setCats] = useState<Cat[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [searchError, setSearchError] = useState<boolean>(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { fetchCatList } = useCatStore();

  const filteredCats = (cats || []).filter((cat) =>
    cat.breeds?.[0]?.name.toLowerCase().includes(searchQuery)
  );

  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value.trim().toLowerCase());

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (!value) {
      setIsDropdownOpen(false);
      return;
    }

    timeoutRef.current = setTimeout(async () => {
      try {
        setIsLoading(true);
        setSearchError(false);
        const data = await fetchCatList();
        setCats(data);
        setIsDropdownOpen(true);
      } catch (error) {
        setSearchError(true);
        console.error("Failed to fetch cats:", error);
        setIsDropdownOpen(true);
      } finally {
        setIsLoading(false);
      }
    }, 300);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setIsDropdownOpen(false);
  };

  return (
    <div className={styles["search-wrapper"]}>
      <input
        value={searchQuery}
        onChange={handleInput}
        type="text"
        className={styles["search"]}
        placeholder="Search for a cat breed"
      />
      {isDropdownOpen && (
        <ul className={styles["cats-container"]}>
          {isLoading ? (
            <p className={styles["error"]}>Loading...</p>
          ) : searchError ? (
            <p className={styles["error"]}>
              Sorry, something went wrong, please try again.
            </p>
          ) : filteredCats.length === 0 ? (
            <p className={styles["error"]}>No results found.</p>
          ) : (
            filteredCats.map((cat) => (
              <li key={cat.id} className={styles["cat"]}>
                <Link
                  to={`/cat/${cat.id}`}
                  onClick={clearSearch}
                  className={styles["cat-inner"]}
                >
                  {cat.breeds[0].name}
                </Link>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
};
