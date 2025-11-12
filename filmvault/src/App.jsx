import React, { useEffect } from "react";
import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./Components/Navbar";
import Movies from "./components/Movies";
import Banner from "./components/Banner";
import WatchList from "./components/WatchList";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0);

  let [watchList, setwatchList] = useState([]);

  let handleAddtowatchList = (movieObj) => {
    let newwatchList = [...watchList, movieObj];
    localStorage.setItem('MovieApp', JSON.stringify(newwatchList));
    setwatchList(newwatchList);
    //console.log("In handleAddtowatchList ");
    //console.log(newwatchList);
  };

  let handleRemovefromwatchList = (movieObj) => {
    let filteredList = watchList.filter((movie) => {
      return movie.id != movieObj.id;
    });
    //console.log("In handleRemovefromwatchList " + filteredList);
    setwatchList(filteredList);
    localStorage.setItem('MovieApp', JSON.stringify(filteredList));
  };

  useEffect(()=>{
    let movieLocalStorage = localStorage.getItem('MovieApp');
    if(!movieLocalStorage)
    {
      return;
    }
    setwatchList(JSON.parse(movieLocalStorage));
  }, []); 

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Banner />{" "}
                <Movies
                  handleAddtowatchList={handleAddtowatchList}
                  handleRemovefromwatchList={handleRemovefromwatchList}
                  watchList={watchList}
                />
              </>
            }
          />
          <Route path="/watchlist" element={<WatchList watchList={watchList} setwatchList={setwatchList} handleRemovefromwatchList={handleRemovefromwatchList}/>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
