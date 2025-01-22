// App.jsx

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./App.css";
import Layout from "./components/Layout";
import { HomePage } from "./components/Home.page";
import { SuperHeroesPage } from "./components/SuperHeroes.page";

import RQSuperHero from "./components/RQSuperHero.page";
import ParallelQueries from "./components/ParallelQueries.page";
import DynamicParallelQueries from "./components/DynamicParallelQueries.page";
import DependentQueries from "./components/DependentQueries";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import RQSuperHeroesPage from "./components/RQSuperHeroes.page";
import PaginatedQueries from "./components/PaginatedQueries";
import InfiniteScrolling from "./components/InfiniteScrolling";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      retryDelay: 1000, // 1 second
    },
  },
});

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, // Use the Layout component
    children: [
      {
        index: true, // This route is used when the path is exactly "/"
        element: <HomePage />,
      },
      {
        path: "super-heroes",
        element: <SuperHeroesPage />,
      },
      {
        path: "rq-super-heroes",
        element: <RQSuperHeroesPage />,
      },
      {
        path: "rq-super-heroes/:heroId",
        element: <RQSuperHero />,
      },
      {
        path: "rq-parallel-queries",
        element: <ParallelQueries />,
      },
      {
        path: "dynamic-queries",
        element: <DynamicParallelQueries heroId={[1, 3]} />,
      },
      {
        path: "dependent-queries",
        element: <DependentQueries departmentId="1" />,
      },
      {
        path: "paginated-queries",
        element: <PaginatedQueries />,
      },
      {
        path: "infinite-scrolling",
        element: <InfiniteScrolling />,
      },
    ],
  },
]);

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </>
  );
}

export default App;
