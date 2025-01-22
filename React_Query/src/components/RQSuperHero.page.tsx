import { useParams } from "react-router";
import useSuperHeroData from "../hooks/useSuperHeroData";

function RQSuperHero() {
  const { heroId } = useParams<{ heroId: string }>();
  console.log(heroId);

  const { isLoading, data, isError, error } = useSuperHeroData(heroId || "");
  console.log(data);

  if (isLoading) {
    return <h2>Loading...</h2>;
  }
  if (isError) {
    return <h2>Error: {(error as Error).message}</h2>;
  }
  return (
    <div>
      {data?.name} - {data?.alterEgo}
    </div>
  );
}

export default RQSuperHero;
