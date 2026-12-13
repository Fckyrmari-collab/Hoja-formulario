// Validaciones que se usan en varios formularios.
// Son las mismas reglas que revisa Flask, así el usuario ve el error antes de enviar.

export const correoValido = (correo) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

export const usuarioValido = (usuario) => /^[A-Za-z0-9._-]{3,50}$/.test(usuario);

export const vacio = (valor) => String(valor ?? "").trim() === "";

export function calcularEdad(fechaTexto) {
  const fecha = new Date(fechaTexto + "T00:00:00");
  const hoy = new Date();
  let edad = hoy.getFullYear() - fecha.getFullYear();
  const aunNoCumple =
    hoy.getMonth() < fecha.getMonth() ||
    (hoy.getMonth() === fecha.getMonth() && hoy.getDate() < fecha.getDate());
  if (aunNoCumple) edad--;
  return edad;
}

export const EXTENSIONES_FOTO = ["png", "jpg", "jpeg", "gif", "webp"];
export const PESO_MAXIMO_FOTO = 5 * 1024 * 1024; // 5 MB
