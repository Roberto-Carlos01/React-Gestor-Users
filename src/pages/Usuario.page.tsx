import { useState } from "react";
import type { UsuarioResponse } from "../types/response/usuarios.response";

export const UsuariosPage = () => {
  const [usuarios, setUsuarios] = useState<UsuarioResponse[]>([
    { id: 1, nombre: "carlos", correo: "Carlos@gmail.com", rol: "ADMIN" },
    { id: 2, nombre: "Juan", correo: "Juan@gmail.com", rol: "ADMIN" },
  ]);
  return (
    <>
      {/*renderizado de listas*/}
      {usuarios.map((usuario, index) => (
        <div key={index}>{JSON.stringify(usuario)}</div>
      ))}
    </>
  );
};
