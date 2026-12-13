import { useCallback, useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Login from "./components/Login.jsx";
import Registro from "./components/Registro.jsx";
import Inicio from "./components/Inicio.jsx";
import FormularioDatos from "./components/FormularioDatos.jsx";
import FormularioAcademico from "./components/FormularioAcademico.jsx";
import FormularioExperiencia from "./components/FormularioExperiencia.jsx";
import VistaPrevia from "./components/VistaPrevia.jsx";
import { pedirApi, sesionVencida } from "./api.js";
import "./App.css";

// Todos los campos de la hoja de vida (incluye los académicos para que .trim() no falle)
const DATOS_INICIALES = {
  foto: null,
  nombre: "",
  edad: "",
  ciudad: "",
  correo: "",
  programa: "",
  ficha: "",
  jornada: "Mañana",
  nivel: "",
  titulo: "",
  institucion: "",
  graduacion: "",
  cursos: [],
  experiencias: []
};

const CLAVE_SESION = "sesionHojaVida";

// La sesión (token + usuario) se guarda en localStorage para no perderla al recargar
function leerSesion() {
  try {
    const guardada = localStorage.getItem(CLAVE_SESION);
    return guardada ? JSON.parse(guardada) : null;
  } catch {
    return null;
  }
}

function App() {
  const [sesion, setSesion] = useState(leerSesion);
  // Pantallas: "login" | "registro" | "inicio" | "formulario"
  const [pantalla, setPantalla] = useState(() => (leerSesion() ? "inicio" : "login"));
  const [paso, setPaso] = useState(1);
  const [datos, setDatos] = useState(DATOS_INICIALES);

  const [aviso, setAviso] = useState("");               // mensajes verdes en login/inicio
  const [correoRecordado, setCorreoRecordado] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [errorGuardar, setErrorGuardar] = useState("");

  // ---------- SESIÓN ----------

  const iniciarSesion = (token, usuario) => {
    const nueva = { token, usuario };
    try {
      localStorage.setItem(CLAVE_SESION, JSON.stringify(nueva));
    } catch {
      // si el navegador no deja guardar, la sesión dura hasta recargar
    }
    setSesion(nueva);
    setAviso("");
    setPantalla("inicio");
  };

  const cerrarSesion = useCallback((mensaje = "") => {
    try {
      localStorage.removeItem(CLAVE_SESION);
    } catch {
      // nada que hacer
    }
    setSesion(null);
    setDatos(DATOS_INICIALES);
    setPaso(1);
    setAviso(typeof mensaje === "string" ? mensaje : "");
    setPantalla("login");
  }, []);

  const sesionExpirada = useCallback(() => {
    cerrarSesion("Tu sesión expiró. Inicia sesión de nuevo.");
  }, [cerrarSesion]);

  const despuesDeRegistrarse = (correo) => {
    setCorreoRecordado(correo);
    setAviso("¡Cuenta creada! Ahora inicia sesión.");
    setPantalla("login");
  };

  // ---------- HOJA DE VIDA ----------

  const empezarHojaVida = () => {
    // El correo de la cuenta se pone por defecto (se puede cambiar)
    setDatos({ ...DATOS_INICIALES, correo: sesion.usuario.correo });
    setPaso(1);
    setErrorGuardar("");
    setAviso("");
    setPantalla("formulario");
  };

  // Conecta React con Flask: manda TODA la hoja de vida (y la foto) en un solo envío
  const guardarhojavida = async () => {
    setGuardando(true);
    setErrorGuardar("");

    const { foto, ...resto } = datos;
    const formulario = new FormData();
    formulario.append("datos", JSON.stringify(resto));
    if (foto) {
      formulario.append("foto", foto);
    }

    try {
      await pedirApi("/api/registrohv", {
        metodo: "POST",
        cuerpo: formulario,
        token: sesion.token
      });
      setDatos(DATOS_INICIALES);
      setPaso(1);
      setAviso("¡Tu hoja de vida se guardó correctamente!");
      setPantalla("inicio");
    } catch (error) {
      if (sesionVencida(error)) {
        sesionExpirada();
        return;
      }
      setErrorGuardar(error.message);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="contenedor">
      <Header usuario={sesion?.usuario} cerrarSesion={() => cerrarSesion()} />

      {pantalla === "login" && (
        <Login
          key={correoRecordado}
          alIniciarSesion={iniciarSesion}
          irARegistro={() => {
            setAviso("");
            setPantalla("registro");
          }}
          aviso={aviso}
          correoInicial={correoRecordado}
        />
      )}

      {pantalla === "registro" && (
        <Registro
          alRegistrarse={despuesDeRegistrarse}
          irALogin={() => setPantalla("login")}
        />
      )}

      {pantalla === "inicio" && sesion && (
        <Inicio
          sesion={sesion}
          aviso={aviso}
          empezar={empezarHojaVida}
          alExpirar={sesionExpirada}
        />
      )}

      {pantalla === "formulario" && sesion && (
        <>
          {paso === 1 && (
            <FormularioDatos
              datos={datos}
              setDatos={setDatos}
              siguiente={() => setPaso(2)}
              cancelar={() => setPantalla("inicio")}
            />
          )}

          {paso === 2 && (
            <FormularioAcademico
              datos={datos}
              setDatos={setDatos}
              siguiente={() => setPaso(3)}
              anterior={() => setPaso(1)}
            />
          )}

          {paso === 3 && (
            <FormularioExperiencia
              datos={datos}
              setDatos={setDatos}
              anterior={() => setPaso(2)}
              siguiente={() => setPaso(4)}
            />
          )}

          {paso === 4 && (
            <VistaPrevia
              datos={datos}
              anterior={() => setPaso(3)}
              guardarhojavida={guardarhojavida}
              guardando={guardando}
              error={errorGuardar}
            />
          )}
        </>
      )}

      <Footer />
    </div>
  );
}

export default App;
