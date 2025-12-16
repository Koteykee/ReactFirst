import styles from "./CharCircles.module.css";

interface CharCirclesProps {
  title: string;
  value: number;
}

export const CharCircles = ({ title, value }: CharCirclesProps) => {
  return (
    <div className={styles["char-row"]}>
      <span>{title}: </span>
      <div className={styles["char-circles"]}>
        {Array.from({ length: 5 }, (_, i) => {
          const n = i + 1;

          return (
            <span
              key={n}
              className={`${styles.circle} ${n <= value ? styles.filled : ""}`}
            />
          );
        })}
      </div>
    </div>
  );
};
