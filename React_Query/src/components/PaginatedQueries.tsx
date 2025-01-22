import { useState } from "react";
import { useSuperHeroesPaginated } from "../services/queries";
import style from "./styles/PaginatedQueries.module.css";

function PaginatedQueries() {
  const [page, setPage] = useState(1);
  const { data, isPending, error, isError, isPlaceholderData, isFetching } =
    useSuperHeroesPaginated(page);
  return (
    <div>
      {isPending ? (
        <div>Loading</div>
      ) : isError ? (
        <div>Error: {error.message}</div>
      ) : (
        <div className={style.postContainer}>
          {data.map((post) => (
            <div key={post.id} className={style.post}>
              <p>UserID : {post.userId}</p>
              <p>Post No : {post.id}</p>
              <p>Post Title : {post.title}</p>
              <p>Post : {post.body}</p>
            </div>
          ))}
        </div>
      )}
      <span>Current Page: {page}</span>
      <button onClick={() => setPage((oldPage) => Math.max(oldPage - 1, 0))}>
        Previous Page
      </button>
      <button
        onClick={() => {
          if (!isPlaceholderData) {
            setPage((oldPage) => Math.max(oldPage + 1));
          }
        }}
        disabled={isPlaceholderData}
      >
        Next Page
      </button>
      {isFetching ? <span>Loading...</span> : null}
    </div>
  );
}

export default PaginatedQueries;
