import axios from "axios";

import { SuperHero } from "../types/SuperHeroTypes";
import { useQuery } from "@tanstack/react-query";

function getSuperHero() {
  return axios.get("http://localhost:5000/superheroes");
}
function getVillains() {
  return axios.get("http://localhost:5000/villains");
}

function ParallelQueries() {
  const { data: superHeroes } = useQuery({
    queryKey: ["superHero"],
    queryFn: getSuperHero,
  });
  const { data: villains } = useQuery({
    queryKey: ["villains"],
    queryFn: getVillains,
  });

  return (
    <div>
      <h1>Superheroes List:</h1>
      <div>
        {superHeroes?.data.map((hero: SuperHero) => (
          <div key={hero.id}>{hero.name}</div>
        ))}
      </div>
      <h1>Villains List:</h1>
      <div>
        {villains?.data.map((villain: SuperHero) => (
          <div key={villain.id}>{villain.name}</div>
        ))}
      </div>
    </div>
  );
}

export default ParallelQueries;
