import React from "react";

function MovieCard({
  movieObj,
  poster_path,
  name,
  handleAddtowatchList,
  handleRemovefromwatchList,
  watchList,
}) {
  function doesContain(movieObj) {
    //console.log('In doesContain' + watchList.length);
    for (let i=0; i<watchList.length; i++) {
      //console.log(movieObj.original_title+watchList[i].id+movieObj.id);
      if (watchList[i].id == movieObj.id) {
        //console.log('in does contain return true'+movieObj.original_title);
        return true;
      }
    }
    //console.log('in does contain return false'+movieObj.original_title);
    return false;
  }
  return (
    <div
      className="h-[40vh] w-[200px] bg-cover bg-center rounded-xl hover:scale-110 duration-300 flex flex-col justify-between items-end hover:cursor-pointer"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${poster_path})`,
      }}
    >
      {doesContain(movieObj) ? (
        <div
          onClick={() => handleRemovefromwatchList(movieObj)}
          className="m-4 w-2 h-2 items-center flex justify-center bg-gray-100/50"
        >
          &#9940;
        </div>
      ) : (
        <div
          onClick={() => handleAddtowatchList(movieObj)}
          className="m-4 w-2 h-2 items-center flex justify-center bg-gray-100/50"
        >
          &#128525;
        </div>
      )}
      <div className="text-white text-xl w-full p-2 text-center bg-gray-900/60 rounded-xl">
        {name}
      </div>
    </div>
  );
}
export default MovieCard;
