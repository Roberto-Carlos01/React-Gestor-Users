import type { UsuarioResponse } from "../../types/response/usuarios.response";
import { useEffect, useState } from "react";
interface UsuarioDetalleProps {
  usuario: UsuarioResponse | null;
  onCancel: (modalOpen: boolean) => void;
}
export const UsuarioForm = ({ usuario, onCancel }: UsuarioDetalleProps) => {
  const [usuarioFormData, setUsuarioFormData] = useState<UsuarioResponse>();
  const initComponent = () => {
    if (usuario) {
      setUsuarioFormData(usuario);
    }
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    initComponent();
  }, []);
  return (
    <>
      <form action="" className="">
        <div>
          <div>
            <label htmlFor="">Nombre Completo</label>
            <input type="text" required value={usuarioFormData?.nombre} />
          </div>
        </div>
        <div>
          <label htmlFor="">Correo</label>
          <input type="text" required value={usuarioFormData?.correo} />
        </div>
        <div>
          <label htmlFor="">Roles</label>
          <input type="text" required value={usuarioFormData?.rol} />
        </div>
        <div>
          <button>Cancelar</button>
          <button>{usuario ? "Actualizar" : "Crear"}</button>
        </div>
      </form>
    </>
  );
};
