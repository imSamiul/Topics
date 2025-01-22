import { useEffect, useMemo } from "react";
import { useGetToDos } from "../services/queries";
import { useInView } from "react-intersection-observer";

function InfiniteScrolling() {
  const { ref, inView } = useInView();
  const {
    data,
    fetchNextPage,

    hasNextPage,
  } = useGetToDos();

  const toDos = useMemo(() => {
    return data?.pages.reduce((acc, page) => {
      return [...acc, ...page];
    }, []);
  }, [data]);

  useEffect(() => {
    if (inView) {
      fetchNextPage();
    }
  }, [inView, fetchNextPage]);

  return (
    <div>
      {toDos?.map((toDo) => {
        return (
          <div key={toDo.id}>
            <p>
              {toDo.id} - {toDo.title} -{" "}
              {toDo.completed ? "Completed" : "Not Completed"}
            </p>
          </div>
        );
      })}

      {/* {hasNextPage && (
        <button onClick={() => fetchNextPage()}>Load More</button>
      )} */}
      {hasNextPage && <div ref={ref}>Loading...</div>}
    </div>
  );
}

export default InfiniteScrolling;
