import { useState } from "react";
import { createContext } from "react";

//setup out blank store--------
 export const  MyStore = createContext();

// make a  provider of our store who takes handles data and sever to the customers
export const ContextProvider = ({ children }) => {
  const [centralValue, setCenteralValue] = useState("me context se hu");
  return <MyStore.Provider value={centralValue}>{children}</MyStore.Provider>;
};
