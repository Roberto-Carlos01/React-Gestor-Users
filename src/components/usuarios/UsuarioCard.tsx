import { useNavigate } from "react-router";
import type { UsuarioResponse } from "../../types/response/usuarios.response";

interface UsuarioDetalleProps {
  usuario: UsuarioResponse;
}
export const UsuarioCard = ({ usuario }: UsuarioDetalleProps) => {
  const navigate = useNavigate();
  return (
    <>
      <div
        key={usuario.id}
        className=""
        onClick={() => navigate("/usuario/detalle")}
      >
        <label htmlFor="">{usuario.nombre}</label>
        <div className="">
          <label htmlFor="">{usuario.correo}</label>
          <label htmlFor="">{usuario.rol}</label>
        </div>
      </div>
    </>
  );
};
