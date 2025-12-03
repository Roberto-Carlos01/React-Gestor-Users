import { useNavigate } from "react-router";

export const UsuarioDetallePage = () => {
  const navigate = useNavigate();
  return (
    <>
      <button onClick={() => navigate("/usuario")}>volver</button>
      <div className="">
        <label htmlFor="">DATOS USUARIO</label>
        {/* <label htmlFor="">{usuario.nombre}</label>
        <label htmlFor="">{usuario.correo}</label>
        <label htmlFor="">{usuario.rol}</label> */}
        <br />
        <label htmlFor="">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cum,
          reprehenderit esse? Tempora ea amet asperiores doloremque veniam
          pariatur atque, provident quis quaerat obcaecati ipsam rem beatae quam
          eveniet culpa consectetur!
        </label>
      </div>
    </>
  );
};
