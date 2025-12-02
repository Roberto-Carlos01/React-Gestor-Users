import { useState } from "react";

export const HomePage = () => {
  //hook useState
  const [titulo, setTitulo] = useState("MI APP USERS");
  const moDificarTitulo = () => {
    setTitulo("MI APP USERS CRUD");
  };
  return (
    <>
      <button onClick={() => moDificarTitulo()}>CAMBIAR TITULO</button>
      <h1>{titulo}</h1>
    </>
  );
};
