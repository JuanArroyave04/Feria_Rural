import Swal from "sweetalert2";

export function getFormData(form) {
  const formData = new FormData(form);
  return {
    nombre: formData.get("nombre"),
    correo: formData.get("correo"),
    telefono: formData.get("telefono"),
    municipio: formData.get("municipio"),
    interes: formData.get("interes"),
    comentario: formData.get("comentario"),
    consentimiento: formData.get("consentimiento") === "on"
  };
}

export function fillForm(form, visitor) {
  form.nombre.value = visitor.nombre || "";
  form.correo.value = visitor.correo || "";
  form.telefono.value = visitor.telefono || "";
  form.municipio.value = visitor.municipio || "";
  form.interes.value = visitor.interes || "";
  form.comentario.value = visitor.comentario || "";
  form.consentimiento.checked = true;
}

export function resetFormMode(form, editingId) {
  const submitLabel = document.getElementById("submitLabel");
  const cancelEditBtn = document.getElementById("cancelEditBtn");
  const formModeText = document.getElementById("formModeText");

  if (editingId) {
    submitLabel.textContent = "Actualizar visitante";
    cancelEditBtn.classList.remove("d-none");
    formModeText.textContent = "Modo edición activo. Ajusta los datos y guarda los cambios.";
  } else {
    submitLabel.textContent = "Guardar visitante";
    cancelEditBtn.classList.add("d-none");
    formModeText.textContent = "Completa los datos y revisa las validaciones antes de guardar.";
    form.reset();
  }
}

export function renderVisitorsTable(visitors, { onDelete, onEdit }) {
  const table = document.getElementById("visitorsTable");
  const emptyState = document.getElementById("emptyState");
  const totalCounter = document.getElementById("totalCounter");

  if (!table || !emptyState) return;
  if (totalCounter) totalCounter.textContent = String(visitors.length);

  if (!visitors.length) {
    table.innerHTML = "";
    emptyState.classList.remove("d-none");
    return;
  }

  emptyState.classList.add("d-none");

  table.innerHTML = visitors
    .map(
      (visitor) => `
      <tr>
        <td>
          <strong>${escapeHtml(visitor.nombre)}</strong><br>
          <small class="text-muted">${escapeHtml(visitor.correo)}</small>
        </td>
        <td>
          <span class="badge rounded-pill text-bg-success-subtle text-success-emphasis border border-success-subtle">${escapeHtml(visitor.interes)}</span><br>
          <small class="text-muted">${escapeHtml(visitor.municipio || "Sin municipio")}</small>
        </td>
        <td>${escapeHtml(visitor.telefono)}</td>
        <td>${formatDate(visitor.fecha)}</td>
        <td class="text-nowrap">
          <button class="btn btn-outline-primary btn-sm me-1" data-edit-id="${visitor.id}" aria-label="Editar registro de ${escapeHtml(visitor.nombre)}">
            <i class="bi bi-pencil-square"></i> Editar
          </button>
          <button class="btn btn-outline-danger btn-sm" data-delete-id="${visitor.id}" aria-label="Eliminar registro de ${escapeHtml(visitor.nombre)}">
            <i class="bi bi-trash"></i> Eliminar
          </button>
        </td>
      </tr>
    `
    )
    .join("");

  table.querySelectorAll("[data-delete-id]").forEach((button) => {
    button.addEventListener("click", () => onDelete(button.dataset.deleteId));
  });

  table.querySelectorAll("[data-edit-id]").forEach((button) => {
    button.addEventListener("click", () => onEdit(button.dataset.editId));
  });
}

export function renderSummary(visitors) {
  const total = visitors.length;
  const uniqueInterests = new Set(visitors.map((visitor) => visitor.interes)).size;
  const latest = visitors[0]?.fecha ? formatDate(visitors[0].fecha) : "Sin registros";

  setText("summaryTotal", total);
  setText("summaryInterests", uniqueInterests);
  setText("summaryLatest", latest);
}

export async function confirmDelete() {
  const result = await Swal.fire({
    title: "Eliminar registro",
    text: "Esta acción quitará el visitante de JSON Server. Confirma solo si ya verificaste el registro.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#dc2626"
  });

  return result.isConfirmed;
}

export function showSuccess(message) {
  Swal.fire({
    icon: "success",
    title: "Operación completada",
    text: message,
    timer: 1900,
    showConfirmButton: false
  });
}

export function showError(message) {
  Swal.fire({
    icon: "error",
    title: "Hay un problema",
    text: message
  });
}

export function updateStatus(message) {
  const status = document.getElementById("appStatus");
  if (status) status.textContent = message;
}

export function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = String(value);
}

function formatDate(value) {
  if (!value) return "Sin fecha";
  return new Intl.DateTimeFormat("es-CO", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
