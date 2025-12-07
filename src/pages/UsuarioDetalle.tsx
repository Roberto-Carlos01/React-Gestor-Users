import { useNavigate } from "react-router";
import { getSelectedUser, useUserStore } from "../state-management/user.store";
// import { useEffect, useState } from "react";
// import type { UsuarioResponse } from "../types/response/usuarios.response";

export const UsuarioDetallePage = () => {
  const navigate = useNavigate();
  //const [usuario, setUsuario] = useState<UsuarioResponse | null>(null);
  const usuario = useUserStore(getSelectedUser);

  // useEffect(() => {
  //   // eslint-disable-next-line react-hooks/set-state-in-effect
  //   setUsuario(getUsuarioSelected);
  // }, []);

  return (
    <>
      <button onClick={() => navigate("/usuario")}>volver</button>
      {usuario != null && (
        <>
          <div className="">
            <label htmlFor="">DATOS USUARIO</label>
            <label htmlFor="">{usuario.nombre}</label>
            <br />
            <label htmlFor="">{usuario.correo}</label>
            <br />
            <label htmlFor="">{usuario.rol}</label>
            <br />
            <br />

            <label htmlFor="">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cum,
              reprehenderit esse? Tempora ea amet asperiores doloremque veniam
              pariatur atque, provident quis quaerat obcaecati ipsam rem beatae
              quam eveniet culpa consectetur!
            </label>
          </div>
        </>
      )}
    </>
  );
};
