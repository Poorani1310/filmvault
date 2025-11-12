import React from "react";

function Pagination({pageNo, handlePrev, handleNext}) 
{
    return (
    <div className="bg-gray-300 p-1 mt-4 gap-10 rounded-l flex justify-center">
      <div onClick={handlePrev}>
        <i className="fa-solid fa-arrow-left"></i>{" "}
      </div>
      <div> {pageNo} </div>
      <div onClick={handleNext}>
        <i className="fa-solid fa-arrow-right onClick={handleNext"></i>
      </div>
    </div>
  );
}

export default Pagination;
