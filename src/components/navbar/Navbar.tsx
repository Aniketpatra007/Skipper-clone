import React from "react";
import NavPart1 from "./NavPart1";
import NavPart2 from "./NavPart2";

const Navbar = () => {
  return (
    <div className="flex justify-around items-center py-3 fixed top-0 left-0 w-full z-10 backdrop-blur-sm ">
      <NavPart1 />
      <NavPart2 />
    </div>
  );
};

export default Navbar;
