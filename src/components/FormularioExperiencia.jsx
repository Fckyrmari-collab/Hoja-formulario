import { useState } from "react";

// La experiencia laboral es OPCIONAL: se puede pasar a la vista previa sin agregar ninguna.
function FormularioExperiencia({ datos, setDatos, anterior, siguiente }) {
  const [empresa, setEmpresa] = useState("");
  const [tiempo, setTiempo] = useState("");
  const [cargo, setCargo] = useState("");

  const [nuevaHabilidad, setNuevaHabilidad] = useState("");
  const [habilidades, setHabilidades] = useState([]);

  const [nuevaFuncion, setNuevaFuncion] = useState("");
  const [funciones, setFunciones] = useState([]);

  const [error, setError] = useState("");

  // ---------- HABILIDADES ----------

  const agregarHabilidad = () => {
    const habilidad = nuevaHabilidad.trim();
    if (habilidad === "") return;
    setHabilidades([...habilidades, habilidad]);
    setNuevaHabilidad("");
  };

  const eliminarHabilidad = (indice) => {
    setHabilidades(habilidades.filter((_, i) => i !== indice));
  };

  // ---------- FUNCIONES ----------

  const agregarFuncion = () => {
    const funcion = nuevaFuncion.trim();
    if (funcion === "") return;
    setFunciones([...funciones, funcion]);
    setNuevaFuncion("");
  };

  const eliminarFuncion = (indice) => {
    setFunciones(funciones.filter((_, i) => i !== indice));
  };

  // ---------- EXPERIENCIA COMPLETA ----------

  const agregarExperiencia = () => {
    if (empresa.trim() === "" || cargo.trim() === "") {
      setError("Ingrese la empresa y el cargo.");
      return;
    }

    // Si dejó escrita una habilidad o función sin darle "+ Agregar", también se incluye
    const nuevaExperiencia = {
      empresa: empresa.trim(),
      cargo: cargo.trim(),
      tiempo: tiempo.trim(),
      habilidades: nuevaHabilidad.trim() ? [...habilidades, nuevaHabilidad.trim()] : habilidades,
      funciones: nuevaFuncion.trim() ? [...funciones, nuevaFuncion.trim()] : funciones
    };

    setDatos((prev) => ({
      ...prev,
      experiencias: [...prev.experiencias, nuevaExperiencia]
    }));

    // Limpiar todo para una nueva experiencia
    setEmpresa("");
    setTiempo("");
    setCargo("");
    setHabilidades([]);
    setFunciones([]);
    setNuevaHabilidad("");
    setNuevaFuncion("");
    setError("");
  };

  const eliminarExperiencia = (indice) => {
    setDatos((prev) => ({
      ...prev,
      experiencias: prev.experiencias.filter((_, i) => i !== indice)
    }));
  };

  // Evita perder una experiencia que se escribió pero no se agregó
  const irAVistaPrevia = () => {
    const hayAlgoEscrito =
      empresa.trim() || cargo.trim() || tiempo.trim() || habilidades.length || funciones.length;
    if (hayAlgoEscrito) {
      setError('Tienes una experiencia escrita sin agregar. Dale "+ Agregar experiencia" o borra esos campos.');
      return;
    }
    siguiente();
  };

  // Enter en los campos de lista agrega el elemento
  const conEnter = (accion) => (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      accion();
    }
  };

  return (
    <div className="formulario">
      <h2>Experiencia Laboral</h2>
      <p className="nota centrado">Esta sección es opcional.</p>

      {error && <p className="mensaje error">{error}</p>}

      <div className="grupo">
        <label>Empresa</label>
        <input
          type="text"
          placeholder="Ingrese la empresa"
          maxLength={150}
          value={empresa}
          onChange={(e) => setEmpresa(e.target.value)}
        />
      </div>

      <div className="grupo">
        <label>Tiempo de Experiencia</label>
        <input
          type="text"
          placeholder="Ejemplo: 1 año"
          maxLength={50}
          value={tiempo}
          onChange={(e) => setTiempo(e.target.value)}
        />
      </div>

      <div className="grupo">
        <label>Cargo</label>
        <input
          type="text"
          placeholder="Ingrese el cargo"
          maxLength={150}
          value={cargo}
          onChange={(e) => setCargo(e.target.value)}
        />
      </div>

      <div className="grupo">
        <label>Habilidades Técnicas</label>
        <div className="curso-agregar">
          <input
            type="text"
            placeholder="Ejemplo: React"
            maxLength={100}
            value={nuevaHabilidad}
            onChange={(e) => setNuevaHabilidad(e.target.value)}
            onKeyDown={conEnter(agregarHabilidad)}
          />
          <button type="button" onClick={agregarHabilidad}>
            + Agregar
          </button>
        </div>

        <div className="lista-cursos">
          {habilidades.map((habilidad, indice) => (
            <div className="curso-item" key={indice}>
              <span>{habilidad}</span>
              <button type="button" onClick={() => eliminarHabilidad(indice)}>
                Eliminar
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="grupo">
        <label>Funciones Desempeñadas</label>
        <div className="curso-agregar">
          <input
            type="text"
            placeholder="Ejemplo: Desarrollo de páginas web"
            maxLength={150}
            value={nuevaFuncion}
            onChange={(e) => setNuevaFuncion(e.target.value)}
            onKeyDown={conEnter(agregarFuncion)}
          />
          <button type="button" onClick={agregarFuncion}>
            + Agregar
          </button>
        </div>

        <div className="lista-cursos">
          {funciones.map((funcion, indice) => (
            <div className="curso-item" key={indice}>
              <span>{funcion}</span>
              <button type="button" onClick={() => eliminarFuncion(indice)}>
                Eliminar
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="botones">
        <button type="button" onClick={agregarExperiencia}>
          + Agregar experiencia
        </button>
      </div>

      <div className="lista-experiencias">
        <h3>Experiencias Registradas</h3>

        {datos.experiencias.length === 0 ? (
          <p>No hay experiencias registradas.</p>
        ) : (
          datos.experiencias.map((exp, indice) => (
            <div className="experiencia-item" key={indice}>
              <h4>{exp.cargo}</h4>
              <p>
                <strong>Empresa:</strong> {exp.empresa}
              </p>
              <p>
                <strong>Tiempo:</strong> {exp.tiempo || "No registrado"}
              </p>

              <p>
                <strong>Habilidades:</strong>
              </p>
              <ul>
                {exp.habilidades.map((habilidad, i) => (
                  <li key={i}>{habilidad}</li>
                ))}
              </ul>

              <p>
                <strong>Funciones:</strong>
              </p>
              <ul>
                {exp.funciones.map((funcion, i) => (
                  <li key={i}>{funcion}</li>
                ))}
              </ul>

              <button type="button" onClick={() => eliminarExperiencia(indice)}>
                Eliminar experiencia
              </button>
            </div>
          ))
        )}
      </div>

      <div className="botones">
        <button type="button" onClick={anterior}>
          Anterior
        </button>
        <button type="button" onClick={irAVistaPrevia}>
          Vista Previa
        </button>
      </div>
    </div>
  );
}

export default FormularioExperiencia;
