import { useState } from "react";
import type { UsuarioResponse } from "../types/response/usuarios.response";
import { UsuarioCard } from "../components/usuarios/UsuarioCard";

export const UsuariosPage = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [usuarios, setUsuarios] = useState<UsuarioResponse[]>([
    { id: 1, nombre: "carlos", correo: "Carlos@gmail.com", rol: "ADMIN" },
    { id: 2, nombre: "Juan", correo: "Juan@gmail.com", rol: "ADMIN" },
    { id: 3, nombre: "Jose", correo: "Jose@gmail.com", rol: "ADMIN" },
  ]);
  return (
    <>
      {/*renderizado de listas*/}
      {usuarios.map((usuario) => (
        <UsuarioCard key={usuario.id} usuario={usuario} />
      ))}
    </>
  );
};
