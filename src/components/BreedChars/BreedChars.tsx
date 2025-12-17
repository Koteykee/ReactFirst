import type {
  BinaryBreedStats,
  Breed,
  NumericBreedStats,
} from "../../types/cat.type";

import { CharCircles } from "../CharCircles/CharCircles";
import styles from "./BreedChars.module.css";

const keys: (keyof NumericBreedStats | keyof BinaryBreedStats)[] = [
  "adaptability",
  "affection_level",
  "stranger_friendly",
  "child_friendly",
  "dog_friendly",
  "energy_level",
  "grooming",
  "health_issues",
  "intelligence",
  "shedding_level",
  "social_needs",
  "vocalisation",
  "hairless",
  "suppressed_tail",
  "short_legs",
  "hypoallergenic",
];

interface BreedCharsProps {
  breed: Breed;
}

const formatTitle = (str: string) => {
  return str.replace(/_/g, " ").replace(/^./, (char) => char.toUpperCase());
};

export const BreedChars = ({ breed }: BreedCharsProps) => {
  return (
    <div className={styles["breed"]}>
      <h3>Breed Characteristics:</h3>
      {keys.map((key) => (
        <CharCircles key={key} title={formatTitle(key)} value={breed[key]} />
      ))}
    </div>
  );
};
