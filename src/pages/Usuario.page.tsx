import { Plus } from "lucide-react";
import { UsuarioCard } from "../components/usuarios/UsuarioCard";
import { useUserStore } from "../state-management/user.store";
import { useState } from "react";
import { UsuarioForm } from "../components/usuarios/UsuarioForm";
import type { UsuarioResponse } from "../types/response/usuarios.response";
import { Modal } from "../components/common/Modal";

export const UsuariosPage = () => {
  const { usuarios } = useUserStore();
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [usuarioSelected, setUsuarioSelected] =
    useState<UsuarioResponse | null>(null);

  const OpenModal = (usuario: UsuarioResponse) => {
    setUsuarioSelected(usuario);
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
    setUsuarioSelected(null);
  };
  return (
    <>
      <div className="usuarios_header">
        <h1 className="usuarios_title">Gestion de Usuarios</h1>
        <button
          className="usuarios_add-button"
          onClick={() => {
            setIsModalOpen(true);
          }}
        >
          <Plus />
          Agregar Usuario
        </button>
      </div>
      <div className="usuarios_list">
        {/*renderizado de listas*/}
        {usuarios.map((usuario) => (
          <UsuarioCard
            key={usuario.id}
            usuario={usuario}
            setModalOpen={OpenModal}
          />
        ))}
      </div>
      {/**MODAL*/}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={usuarioSelected == null ? "Crear usuario" : "Editar Usuario"}
      >
        <UsuarioForm usuario={usuarioSelected} onCancel={closeModal} />
      </Modal>
    </>
  );
};
