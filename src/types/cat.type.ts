export interface Cat {
  id: string;
  url: string;
  width: number;
  height: number;
  breeds: Breed[];
}

export interface NumericBreedStats {
  adaptability: number;
  affection_level: number;
  stranger_friendly: number;
  child_friendly: number;
  dog_friendly: number;
  energy_level: number;
  grooming: number;
  health_issues: number;
  intelligence: number;
  shedding_level: number;
  social_needs: number;
  vocalisation: number;
}

export interface BinaryBreedStats {
  hairless: 0 | 1;
  suppressed_tail: 0 | 1;
  short_legs: 0 | 1;
  hypoallergenic: 0 | 1;
}

export interface BreedInfo {
  id: string;
  name: string;
  description: string;
  temperament: string;
  origin: string;
  life_span: string;
  weight: {
    metric: string;
  };
  vetstreet_url?: string;
  vcahospitals_url?: string;
}

export interface Breed extends BreedInfo, NumericBreedStats, BinaryBreedStats {}
