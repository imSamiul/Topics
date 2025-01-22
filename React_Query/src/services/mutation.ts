import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNewSuperHero, deleteHero, updateHeroName } from "./api";
import { SuperHero } from "../types/SuperHeroTypes";

export function useCreateSuperHero() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (superHero: SuperHero) => createNewSuperHero(superHero),
    onMutate: () => {
      console.log("mutate");
    },
    onError: () => {
      console.log("error");
    },
    onSuccess: () => {
      console.log("success");
    },
    onSettled: async (_, error) => {
      if (error) {
        console.log("error");
      } else {
        await queryClient.invalidateQueries({ queryKey: ["super-heroes"] });
      }
    },
  });
}

export function useUpdateHeroName() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: SuperHero) => updateHeroName(data),
    onSettled: async (_, error, variables) => {
      if (error) {
        console.log("error");
      } else {
        await queryClient.invalidateQueries({ queryKey: ["super-heroes"] });
        await queryClient.invalidateQueries({
          queryKey: ["superHero", { id: variables.id }],
        });
      }
    },
  });
}

export function useDeleteSuperHero() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteHero(id),
    onSuccess: () => {
      console.log("Delete super hero successfully");
    },
    onSettled: async (_, error) => {
      if (error) {
        console.log(error);
      } else {
        await queryClient.invalidateQueries({ queryKey: ["super-heroes"] });
      }
    },
  });
}
