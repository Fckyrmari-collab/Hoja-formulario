import { useState } from "react";
import {
  correoValido,
  EXTENSIONES_FOTO,
  PESO_MAXIMO_FOTO,
  vacio
} from "../validaciones.js";

function FormularioDatos({ datos, setDatos, siguiente, cancelar }) {
  const [error, setError] = useState("");

  const actualizar = (campo, valor) => {
    setDatos((anterior) => ({ ...anterior, [campo]: valor }));
  };

  // Se guarda el ARCHIVO (no solo el nombre) para poder subirlo a Flask
  const elegirFoto = (e) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;

    const extension = archivo.name.split(".").pop().toLowerCase();
    if (!EXTENSIONES_FOTO.includes(extension)) {
      setError("La foto debe ser una imagen (png, jpg, jpeg, gif o webp).");
      e.target.value = "";
      return;
    }
    if (archivo.size > PESO_MAXIMO_FOTO) {
      setError("La foto es muy pesada. El máximo es 5 MB.");
      e.target.value = "";
      return;
    }
    setError("");
    actualizar("foto", archivo);
  };

  const validar = () => {
    const obligatorios = [datos.nombre, datos.edad, datos.ciudad, datos.correo, datos.programa, datos.ficha];
    if (obligatorios.some(vacio)) {
      return "Por favor, complete todos los campos antes de continuar.";
    }
    const edad = Number(datos.edad);
    if (!Number.isInteger(edad) || edad < 14 || edad > 100) {
      return "La edad debe ser un número entero entre 14 y 100.";
    }
    if (!correoValido(datos.correo.trim())) {
      return "El correo no tiene un formato válido.";
    }
    if (!/^\d{1,10}$/.test(String(datos.ficha).trim()) || Number(datos.ficha) > 2147483647) {
      return "La ficha debe ser un número de máximo 10 dígitos.";
    }
    return "";
  };

  const continuar = (e) => {
    e.preventDefault();
    const problema = validar();
    setError(problema);
    if (!problema) siguiente();
  };

  return (
    <div className="formulario">
      <h2>Registro de Aprendices</h2>

      {error && <p className="mensaje error">{error}</p>}

      <form onSubmit={continuar} noValidate>
        <div className="grupo">
          <label>Fotografía (opcional)</label>
          <input type="file" accept="image/*" onChange={elegirFoto} />
          {datos.foto && (
            <p className="nota">
              Foto seleccionada: {datos.foto.name}{" "}
              <button type="button" className="enlace" onClick={() => actualizar("foto", null)}>
                Quitar
              </button>
            </p>
          )}
        </div>
        <div className="grupo">
          <label>Nombre Completo</label>
          <input type="text" placeholder="Ingrese su nombre" maxLength={150} value={datos.nombre} onChange={(e) => actualizar("nombre", e.target.value)} />
        </div>
        <div className="grupo">
          <label>Edad</label>
          <input type="number" min={14} max={100} placeholder="Ingrese su edad" value={datos.edad} onChange={(e) => actualizar("edad", e.target.value)} />
        </div>
        <div className="grupo">
          <label>Ciudad</label>
          <input type="text" placeholder="Ingrese su ciudad" maxLength={100} value={datos.ciudad} onChange={(e) => actualizar("ciudad", e.target.value)} />
        </div>
        <div className="grupo">
          <label>Programa de formación</label>
          <input type="text" placeholder="Ejemplo: ADSO" maxLength={150} value={datos.programa} onChange={(e) => actualizar("programa", e.target.value)} />
        </div>
        <div className="grupo">
          <label>Correo Electrónico</label>
          <input type="email" placeholder="correo@sena.edu.co" maxLength={150} value={datos.correo} onChange={(e) => actualizar("correo", e.target.value)} />
        </div>
        <div className="grupo">
          <label>Número de Ficha</label>
          <input type="text" inputMode="numeric" placeholder="Ingrese la ficha" maxLength={10} value={datos.ficha} onChange={(e) => actualizar("ficha", e.target.value)} />
        </div>
        <div className="grupo">
          <label>Jornada</label>
          <select value={datos.jornada} onChange={(e) => actualizar("jornada", e.target.value)}>
            <option>Mañana</option>
            <option>Tarde</option>
            <option>Noche</option>
            <option>Mixta</option>
          </select>
        </div>

        <div className="botones">
          <button type="button" onClick={cancelar}>
            Cancelar
          </button>
          <button type="submit">Continuar Registro</button>
        </div>
      </form>
    </div>
  );
}

export default FormularioDatos;
