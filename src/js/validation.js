const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const NAME_PATTERN = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:\s+[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)+$/;
const PHONE_PATTERN = /^3\d{9}$/;

export function normalizeVisitor(data) {
  return {
    nombre: String(data.nombre || "").trim().replace(/\s+/g, " "),
    correo: String(data.correo || "").trim().toLowerCase(),
    telefono: String(data.telefono || "").replace(/\D/g, ""),
    municipio: String(data.municipio || "").trim().replace(/\s+/g, " "),
    interes: String(data.interes || "").trim(),
    comentario: String(data.comentario || "").trim().replace(/\s+/g, " "),
    consentimiento: Boolean(data.consentimiento)
  };
}

export function validateVisitor(rawData, visitors = [], editingId = null) {
  const data = normalizeVisitor(rawData);
  const errors = {};

  if (!data.nombre) {
    errors.nombre = "Escribe el nombre completo del visitante.";
  } else if (data.nombre.length < 6 || !NAME_PATTERN.test(data.nombre)) {
    errors.nombre = "Escribe nombre y apellido, solo con letras y espacios.";
  }

  if (!data.correo) {
    errors.correo = "Escribe el correo electrónico del visitante.";
  } else if (!EMAIL_PATTERN.test(data.correo)) {
    errors.correo = "Escribe un correo válido. Ejemplo: nombre@correo.com.";
  }

  const onlyNumbers = data.telefono.replace(/\D/g, "");
  if (!onlyNumbers) {
    errors.telefono = "Escribe un número de celular colombiano.";
  } else if (onlyNumbers.length !== 10 || !PHONE_PATTERN.test(onlyNumbers)) {
    errors.telefono = "El celular debe tener exactamente 10 dígitos y comenzar por 3.";
  }

  if (!data.municipio || data.municipio.length < 3) {
    errors.municipio = "Indica el municipio o vereda del visitante.";
  }

  if (!data.interes) {
    errors.interes = "Selecciona el interés principal del visitante.";
  }

  if (!data.comentario || data.comentario.length < 10) {
    errors.comentario = "Escribe un comentario de mínimo 10 caracteres.";
  } else if (data.comentario.length > 220) {
    errors.comentario = "El comentario no debe superar los 220 caracteres.";
  }

  if (!data.consentimiento) {
    errors.consentimiento = "Debes confirmar que la información fue revisada antes de guardarla.";
  }

  const repeatedEmail = visitors.some((visitor) => visitor.id !== editingId && String(visitor.correo || "").toLowerCase() === data.correo);
  const repeatedPhone = visitors.some((visitor) => visitor.id !== editingId && String(visitor.telefono || "").replace(/\D/g, "") === data.telefono);

  if (repeatedEmail) {
    errors.correo = "Este correo ya está registrado. Revisa la tabla antes de guardar duplicados.";
  }

  if (repeatedPhone) {
    errors.telefono = "Este celular ya está registrado. Usa otro número o edita el registro existente.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data
  };
}

export function clearValidation(form) {
  form.querySelectorAll(".is-invalid").forEach((input) => input.classList.remove("is-invalid"));
  form.querySelectorAll(".invalid-feedback").forEach((feedback) => {
    feedback.textContent = "";
  });
}

export function showValidationErrors(errors) {
  const map = {
    nombre: ["nombre", "errorNombre"],
    correo: ["correo", "errorCorreo"],
    telefono: ["telefono", "errorTelefono"],
    municipio: ["municipio", "errorMunicipio"],
    interes: ["interes", "errorInteres"],
    comentario: ["comentario", "errorComentario"],
    consentimiento: ["consentimiento", "errorConsentimiento"]
  };

  Object.entries(errors).forEach(([field, message]) => {
    const [inputId, errorId] = map[field] || [];
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);

    if (input && error) {
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
      error.textContent = message;
    }
  });

  const firstInvalid = document.querySelector(".is-invalid");
  firstInvalid?.focus();
}
