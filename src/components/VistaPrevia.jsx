import { useEffect, useState } from "react";
import ResumenHojaVida from "./ResumenHojaVida.jsx";

function VistaPrevia({ datos, anterior, guardarhojavida, guardando, error }) {
  // Para mostrar la foto elegida antes de subirla
  const [fotoUrl, setFotoUrl] = useState(null);

  useEffect(() => {
    if (!(datos.foto instanceof File)) {
      setFotoUrl(null);
      return;
    }
    const url = URL.createObjectURL(datos.foto);
    setFotoUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [datos.foto]);

  return (
    <div className="formulario vista-previa">
      <h2>Vista Previa de la Hoja de Vida</h2>

      <ResumenHojaVida datos={datos} fotoUrl={fotoUrl} />

      {error && <p className="mensaje error">{error}</p>}

      <div className="botones">
        <button type="button" onClick={anterior} disabled={guardando}>
          Anterior
        </button>

        <button type="button" onClick={guardarhojavida} disabled={guardando}>
          {guardando ? "Guardando..." : "Confirmar Registro"}
        </button>
      </div>
    </div>
  );
}

export default VistaPrevia;
