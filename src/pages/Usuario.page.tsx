import { UsuarioCard } from "../components/usuarios/UsuarioCard";
import { useUserStore } from "../state-management/user.store";

export const UsuariosPage = () => {
  const { usuarios } = useUserStore();

  return (
    <>
      {/*renderizado de listas*/}
      {usuarios.map((usuario) => (
        <UsuarioCard key={usuario.id} usuario={usuario} />
      ))}
    </>
  );
};
