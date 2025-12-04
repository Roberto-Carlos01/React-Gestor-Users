import { create } from "zustand";
import type { UsuarioRequest } from "../types/request/usuario.request";
import type { UsuarioResponse } from "../types/response/usuarios.response";

interface UserState {
  usuarios: UsuarioResponse[];
  usuarioSelected: UsuarioResponse | null;
}

interface UsuarioActions {
  createUsuario: (usuario: UsuarioRequest) => void;
  updateUsuario: (id: number, usuarioRequest: UsuarioRequest) => void;
  deleteUsuario: (id: number) => void;
  listarUsuario: () => UsuarioResponse[];
  getUsuarioById: (id: number) => UsuarioResponse | null;
  setUsuarioSelected: (UsuarioResponse: UsuarioResponse) => void;
  getUsuarioSelected: () => UsuarioResponse | null;
}
type UserStore = UserState & UsuarioActions;

export const useUserStore = create<UserStore>((set, get) => ({
  usuarios: [
    { id: 1, nombre: "carlos", correo: "Carlos@gmail.com", rol: "ADMIN" },
    { id: 2, nombre: "Juan", correo: "Juan@gmail.com", rol: "ADMIN" },
    { id: 3, nombre: "Jose", correo: "Jose@gmail.com", rol: "ADMIN" },
  ],
  usuarioSelected: null,
  createUsuario: (UsuarioRequest) => {
    set((state) => ({
      usuarios: [
        ...state.usuarios,
        { ...UsuarioRequest, id: state.usuarios.length + 1 },
      ],
    }));
  },
  updateUsuario: (id, UsuarioRequest) => {
    set((state) => ({
      usuarios: state.usuarios.map((usuario) =>
        usuario.id === id ? { ...usuario, ...UsuarioRequest } : usuario
      ),
    }));
  },
  deleteUsuario: (id) => {
    set((state) => ({
      usuarios: state.usuarios.filter((usuario) => usuario.id !== id),
    }));
  },
  listarUsuario: () => {
    return get().usuarios;
  },
  getUsuarioById: (id) => {
    return get().usuarios.find((usuario) => usuario.id === id) || null;
  },
  setUsuarioSelected: (UsuarioResponse) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    set((state) => ({
      usuarioSelected: UsuarioResponse,
    }));
  },
  getUsuarioSelected: () => {
    return get().usuarioSelected || null;
  },
}));

//querys , consultas, selecttores
export const getSelectedUser = (state: UserStore) => state.usuarioSelected;
export const selectUserByRol = (rol: string) => (state: UserStore) =>
  state.usuarios.filter((user) => user.rol === rol);
