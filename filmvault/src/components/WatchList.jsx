import React, { useEffect, useState } from "react";
import generids from "../utility/Gener";

function WatchList({ watchList, setwatchList, handleRemovefromwatchList }) {
  const [search, setSearch] = useState("");
  const [genreList, setgenreList] = useState(["All Generes"]);
  const [currGener, setcurrGener] = useState("All Generes");

  let handleSearch = (e) => {
    setSearch(e.target.value);
    //console.log(e.target.value);
  };

  let sortIncreasing = () => {
    let sortedIncreasing = watchList.sort((movieA, movieB) => {
      return movieA.vote_average - movieB.vote_average;
    });
    setwatchList([...sortedIncreasing]);
  };

  let sortDecreasing = () => {
    let sortedDecreasing = watchList.sort((movieA, movieB) => {
      return movieB.vote_average - movieA.vote_average;
    });
    setwatchList([...sortedDecreasing]);
  };

  let handleFilter = (gener) => {
    setcurrGener(gener);
  };

  useEffect(() => {
    let temp = watchList.map((movieObj) => {
      return generids[movieObj.genre_ids[0]];
    });
    temp = new Set(temp);
    setgenreList(["All Generes", ...temp]);
    //console.log(temp);
  }, [watchList]);

  return (
    <>
      <div className="flex flex-wrap justify-center m-4 p-3">
        {genreList.map((gener) => {
          return (
            <div
              onClick={()=>{handleFilter(gener)}}
              className={
                gener == currGener
                  ? "p-2 m-2 bg-blue-400 rounded-lg"
                  : "p-2 m-2 bg-gray-400 rounded-lg"
              }
            >
              {gener}
            </div>
          );
        })}
      </div>

      <div className="flex justify-center my-4">
        <input
          type="text"
          onChange={handleSearch}
          value={search}
          placeholder="Search Movies"
          className="h-[1.5rem] w-[10rem] p-1 bg-gray-300 outline-none text-s p-1"
        />
      </div>
      <div className="overflow-hidden rounded-lg border border-gray m-8 flex justify">
        <table className="w-full text-gray-500 text-center">
          <thead className="border-b-2">
            <tr>
              <th>Name</th>
              <th className="flex justify-center">
                <div onClick={sortIncreasing} className="p-2">
                  <i className="fa-solid fa-arrow-up"></i>
                </div>
                <div className="p-2">Rating</div>
                <div onClick={sortDecreasing} className="p-2">
                  <i className="fa-solid fa-arrow-down"></i>
                </div>
              </th>
              <th>Popularity</th>
              <th>Genere</th>
            </tr>
          </thead>
          <tbody>
            {watchList.filter((movieObj)=>{
              if(currGener == 'All Generes'){
                return true;
              }
              else{
                return generids[movieObj.genre_ids[0]]==currGener; 
              }
            }).filter((movieObj) => {
                return movieObj.original_title
                  .toLowerCase()
                  .includes(search.toLocaleLowerCase());
              })
              .map((movieObj) => {
                return (
                  <tr className="border-b-2">
                    <td className="flex items-center px-2 py-2">
                      <img
                        className="h-[6rem] w-[10rem] p-3"
                        src={`https://image.tmdb.org/t/p/original${movieObj.poster_path}`}
                      />
                      <div className="mx-10">{movieObj.original_title}</div>
                    </td>
                    <td>{movieObj.vote_average}</td>
                    <td>{movieObj.popularity}</td>
                    <td>{generids[movieObj.genre_ids[0]]}</td>
                    <td onClick={()=>{handleRemovefromwatchList(movieObj)}} className="text-red-800">Delete</td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default WatchList;
