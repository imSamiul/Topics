import axios from "axios";
import { SuperHero } from "../types/SuperHeroTypes";
import { PostType } from "../types/PostTypes";
import { ToDoType } from "../types/ToDoType";

const BASE_URL = "http://localhost:5000";
const axiosInstance = axios.create({ baseURL: BASE_URL });

export async function getSuperHeroList() {
  return await axiosInstance.get<SuperHero[]>("superheroes");
}

export async function getHeroDetails(id: number) {
  return (await axiosInstance.get<SuperHero>(`superheroes/${id}`)).data;
}
export async function fetchHeroDetails(heroId: string) {
  return (
    await axiosInstance.get<SuperHero>(
      `http://localhost:5000/superheroes/${heroId}`
    )
  ).data;
}

export async function createNewSuperHero(hero: SuperHero) {
  return await axiosInstance.post("superheroes", hero);
}
export async function updateHeroName(data: SuperHero) {
  return await axiosInstance.put(`superheroes/${data.id}`, data);
}
export async function deleteHero(id: string) {
  return await axiosInstance.delete(`superheroes/${id}`);
}
export async function getSuperHeroesPaginated(page = 1) {
  console.log(page);

  // default argument will be 1
  return (
    await axios.get<PostType[]>(
      `http://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=5`
    )
  ).data; // limit 3 means each page should show 3 superheroes
}

export async function getToDos({ pageParam }: { pageParam: number }) {
  console.log(pageParam);

  return (
    await axios.get<ToDoType[]>(
      `https://jsonplaceholder.typicode.com/todos?_page=${pageParam}`
    )
  ).data;
}
