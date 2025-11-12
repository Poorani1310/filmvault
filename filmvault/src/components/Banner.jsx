import React from "react";

function Banner() {
  return (
    <div
      className="h-[20vh] md:h-[75vh] bg-cover bg-center flex items-end"
      style={{
        backgroundImage:
          "url(https://www.actusf.com/files/new_images/actualit%C3%A9s/Ao%C3%BBt%202023/Jurassic%20World%20Rebirth01.jpg)",
      }}
    >
      <div className="w-full text-black text-xl items-center justify justify-center bg-yellow-300 p-2">
        Jurassic World - Rebirth
      </div>
    </div>
  );
}

export default Banner;
