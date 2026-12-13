// Dirección de la API de Flask
export const API_URL = "http://127.0.0.1:5000";

// Error con el código HTTP para saber qué pasó (401 = sesión vencida, 409 = repetido, etc.)
export class ErrorApi extends Error {
  constructor(mensaje, estado, datos) {
    super(mensaje);
    this.estado = estado;
    this.datos = datos;
  }
}

// Función única para hablar con Flask.
// - Si "cuerpo" es FormData (cuando hay foto) se manda tal cual.
// - Si es un objeto normal se manda como JSON.
// - Si hay token se agrega el encabezado Authorization: Bearer <token>.
export async function pedirApi(ruta, { metodo = "GET", cuerpo, token } = {}) {
  const opciones = { method: metodo, headers: {} };

  if (token) {
    opciones.headers.Authorization = `Bearer ${token}`;
  }

  if (cuerpo instanceof FormData) {
    opciones.body = cuerpo;
  } else if (cuerpo !== undefined) {
    opciones.headers["Content-Type"] = "application/json";
    opciones.body = JSON.stringify(cuerpo);
  }

  let respuesta;
  try {
    respuesta = await fetch(API_URL + ruta, opciones);
  } catch {
    throw new ErrorApi(
      "No se pudo conectar con el servidor. Revisa que Flask y XAMPP estén encendidos.",
      0
    );
  }

  let datos = {};
  try {
    datos = await respuesta.json();
  } catch {
    datos = {};
  }

  if (!respuesta.ok) {
    // Flask a veces responde con "error", otras con "mensaje" y JWT con "msg"
    const mensaje =
      datos.error || datos.mensaje || datos.msg || "Ocurrió un error inesperado.";
    throw new ErrorApi(mensaje, respuesta.status, datos);
  }

  return datos;
}

// true si la respuesta indica que el token venció o no es válido
export const sesionVencida = (error) => error.estado === 401 || error.estado === 422;
