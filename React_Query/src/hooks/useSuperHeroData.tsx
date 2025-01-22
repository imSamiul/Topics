import { useQuery, useQueryClient } from "@tanstack/react-query";

import { SuperHero } from "../types/SuperHeroTypes";
import { fetchHeroDetails } from "../services/api";

function useSuperHeroData(heroId: string) {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: ["superHero", heroId],
    queryFn: () => fetchHeroDetails(heroId),
    initialData: () => {
      return queryClient
        .getQueryData<{ data: SuperHero[] }>(["super-heroes"])
        ?.data.find((superHero: SuperHero) => superHero.id === heroId);
    },
  });
}

export default useSuperHeroData;
