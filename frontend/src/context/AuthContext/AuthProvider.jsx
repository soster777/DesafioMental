import { createContext, useEffect, useState } from "react";
import { api, obtenerToken, guardarToken, borrarToken, alVencerSesion } from "../../api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargandoSesion, setCargandoSesion] = useState(true);

  // si cualquier pedido da 401, se borra la sesión y RutaPrivada manda al login
  useEffect(() => {
    alVencerSesion(() => {
      borrarToken();
      setUsuario(null);
    });
  }, []);

  // al abrir la app, si hay un token guardado le pregunto al backend de quién es
  useEffect(() => {
    if (obtenerToken() === null) {
      setCargandoSesion(false);
      return;
    }
    api
      .get("/auth/yo")
      .then(setUsuario)
      .catch((error) => {
        if (error.status === 401) {
          borrarToken();
        }
      })
      .finally(() => setCargandoSesion(false));
  }, []);

  // el registro no inicia sesión: después de crear la cuenta hay que loguearse
  async function registrar(datos) {
    await api.post("/auth/registro", datos);
  }

  async function login(nombre, clave) {
    const respuesta = await api.post("/auth/login", { usuario: nombre, clave: clave });
    guardarToken(respuesta.token);
    setUsuario(respuesta.usuario);
  }

  async function logout() {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      // aunque falle el servidor, la sesión se cierra igual en este navegador
    }
    borrarToken();
    setUsuario(null);
  }

  return (
    <AuthContext.Provider value={{ usuario, cargandoSesion, registrar, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
