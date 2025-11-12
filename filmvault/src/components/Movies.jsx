import React, { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import MovieCard from "./MovieCard";
import Pagination from "./Pagination";

function Movies({handleAddtowatchList, handleRemovefromwatchList, watchList}) {
  const [movies, setMovies] = useState([]);
  const [pageNo, setpageNo] = useState(1);

  const handlePrev = () => {
    if (pageNo == 1) {
      setpageNo(1);
    } else {
      setpageNo(pageNo - 1);
    }
  };

  const handleNext = () => {
    setpageNo(pageNo + 1);
  };

  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/popular?api_key=7da0280ffae2072dc328591579b3c959&language=en-US&page=${pageNo}`
      )
      .then(function (res) {
        setMovies(res.data.results);
      });
  }, [pageNo]);

  return (
    <div className="p-3">
      <div className="text-2xl font-bold text-center pb-5">Trending Movies</div>
      <div className="flex flex-row flex-wrap justify-around gap-10">
        {movies.map((movieObj) => {
          return (
            <MovieCard
              //key={movieObj.id}
              movieObj={movieObj}
              poster_path={movieObj.poster_path}
              name={movieObj.original_title}
              handleAddtowatchList={handleAddtowatchList}
              handleRemovefromwatchList={handleRemovefromwatchList}
              watchList={watchList}
            />
          );
        })}
      </div>
      <Pagination
        pageNo={pageNo}
        handlePrev={handlePrev}
        handleNext={handleNext}
      />
    </div>
  );
}

export default Movies;
