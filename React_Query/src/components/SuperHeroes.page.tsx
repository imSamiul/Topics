import { useState, useEffect } from "react";
import axios from "axios";
import { SuperHero } from "../types/SuperHeroTypes";

type Error = {
  message: string;
};

export const SuperHeroesPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<SuperHero[]>([]);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    axios
      .get("http://localhost:4000/superheroes")
      .then((res) => {
        setData(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return <h2>Loading...</h2>;
  }
  if (error) {
    return <h2>Error: {error.message}</h2>;
  }

  return (
    <>
      <h2>Super Heroes Page</h2>
      {data.map((hero, index: number) => {
        return <div key={index}>{hero.name}</div>;
      })}
    </>
  );
};
