import React, { useContext } from "react";
import { MyStore } from "../context/MyConntext";

const Comp4 = () => {
  const cd = useContext(MyStore);

  console.log(cd);

  return (
    <div>
      <h1>Component inside Comp3</h1>
    </div>
  );
};

export default Comp4;