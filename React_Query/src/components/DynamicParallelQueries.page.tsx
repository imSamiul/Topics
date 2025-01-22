import { useSingleSuperHeroDetails } from "../services/queries";

// useQueries has been used here.
function DynamicParallelQueries({ heroId }: { heroId: number[] }) {
  const queryResults = useSingleSuperHeroDetails(heroId);
  // console.log(queryResults?.[0]?.data);

  return (
    <div>
      {queryResults.map((result, index) => (
        <div key={index}>
          <h3>{result.data?.name}</h3>
          <p>{result.data?.alterEgo}</p>
        </div>
      ))}
    </div>
  );
}

export default DynamicParallelQueries;
