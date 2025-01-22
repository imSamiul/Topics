import {
  keepPreviousData,
  useInfiniteQuery,
  useQueries,
  useQuery,
} from "@tanstack/react-query";
import {
  getHeroDetails,
  getSuperHeroesPaginated,
  getSuperHeroList,
  getToDos,
} from "./api";

// useQuery options:
// cacheTime: 5000, // Default is 5 minutes
// staleTime: 0, // Default is 0 seconds (always refetch)
// refetchOnWindowFocus: true, // Default is true
// refetchOnMount: true, // Default is true
// refetchInterval: pull, // Default is false
//  refetchIntervalInBackground: true, // Default is false
// enabled: false, // Default is true because the query runs on mount
// onSuccess: onSuccessCallback, // deprecated
// onError: onErrorCallback, // deprecated
//   select: (data: SuperHeroesResponse) => {
//     const superHeroNames = data.data.map((hero) => hero.alterEgo);
//     return superHeroNames;
//   },

export function useSuperHeroesData() {
  return useQuery({
    queryKey: ["super-heroes"],
    queryFn: getSuperHeroList,
  });
}

export function useSingleSuperHeroDetails(
  heroId: (number | undefined)[] | undefined
) {
  return useQueries({
    queries: (heroId ?? []).map((id) => {
      return {
        queryKey: ["superHero", id],
        queryFn: () => getHeroDetails(id!),
      };
    }),
  });
}

export function useSuperHeroesPaginated(page: number) {
  console.log(page);

  return useQuery({
    queryKey: ["jsonPlaceholder-post", { page }],
    queryFn: () => getSuperHeroesPaginated(page),
    placeholderData: keepPreviousData,
  });
}

export function useGetToDos() {
  return useInfiniteQuery({
    queryKey: ["toDos"],
    queryFn: getToDos,
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === 0 ? undefined : allPages.length + 1;
    },
  });
}
