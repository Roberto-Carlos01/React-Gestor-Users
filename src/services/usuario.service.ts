import type { UsuarioRequest } from "../types/request/usuario.request";
import type { UsuarioResponse } from "../types/response/usuarios.response";

export class UsuarioService {
  public static async listarUsuario(): Promise<UsuarioResponse[]> {
    //await obtenerUsuarios();
    //return [];
  }

  public static async detalleUsuario(id: number): Promise<UsuarioResponse> {
    //
  }
  public static async crearUsuario(
    usuarioRequest: UsuarioRequest
  ): Promise<UsuarioResponse> {
    //
  }
  public static async actualizarUsuario(
    usuarioRequest: UsuarioRequest
  ): Promise<UsuarioRequest> {
    //
  }

  public static async eliminarUsuario(id: number) {
    //
  }
}
