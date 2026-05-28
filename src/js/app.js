import "../css/styles.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { createVisitor, deleteVisitor, getVisitors, updateVisitor } from "./api.js";
import { renderInterestChart } from "./chart.js";
import { clearValidation, showValidationErrors, validateVisitor } from "./validation.js";
import {
  confirmDelete,
  downloadFile,
  fillForm,
  getFormData,
  renderSummary,
  renderVisitorsTable,
  resetFormMode,
  showError,
  showSuccess,
  updateStatus
} from "./ui.js";

const state = {
  visitors: [],
  search: "",
  interest: "",
  editingId: null
};

const form = document.getElementById("visitorForm");
const reloadBtn = document.getElementById("reloadBtn");
const searchInput = document.getElementById("searchInput");
const filterInterest = document.getElementById("filterInterest");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const exportJsonBtn = document.getElementById("exportJsonBtn");
const exportCsvBtn = document.getElementById("exportCsvBtn");

async function init() {
  bindEvents();
  await loadVisitors();
}

function bindEvents() {
  form.addEventListener("submit", handleSubmit);
  reloadBtn.addEventListener("click", loadVisitors);
  cancelEditBtn.addEventListener("click", cancelEditing);
  exportJsonBtn.addEventListener("click", exportJson);
  exportCsvBtn.addEventListener("click", exportCsv);

  searchInput.addEventListener("input", (event) => {
    state.search = event.target.value.toLowerCase().trim();
    render();
  });

  filterInterest.addEventListener("change", (event) => {
    state.interest = event.target.value;
    render();
  });
}

async function loadVisitors() {
  try {
    updateStatus("Cargando registros desde JSON Server...");
    state.visitors = await getVisitors();
    render();
    updateStatus("Registros actualizados correctamente.");
  } catch (error) {
    console.error(error);
    updateStatus("No fue posible conectar con JSON Server.");
    showError("No se pudo conectar con JSON Server. Ejecuta npm run start y revisa http://localhost:3001/visitantes.");
  }
}

async function handleSubmit(event) {
  event.preventDefault();
  clearValidation(form);

  const rawData = getFormData(form);
  const validation = validateVisitor(rawData, state.visitors, state.editingId);

  if (!validation.isValid) {
    showValidationErrors(validation.errors);
    updateStatus("El formulario tiene datos pendientes por corregir.");
    showError("Revisa los campos marcados antes de guardar.");
    return;
  }

  const visitor = {
    id: state.editingId || crypto.randomUUID(),
    ...validation.data,
    fecha: state.editingId
      ? state.visitors.find((item) => item.id === state.editingId)?.fecha || new Date().toISOString()
      : new Date().toISOString(),
    actualizado: new Date().toISOString()
  };

  try {
    if (state.editingId) {
      await updateVisitor(state.editingId, visitor);
      showSuccess("El visitante fue actualizado correctamente.");
    } else {
      await createVisitor(visitor);
      showSuccess("El visitante fue guardado en JSON Server.");
    }

    state.editingId = null;
    resetFormMode(form, state.editingId);
    clearValidation(form);
    await loadVisitors();
  } catch (error) {
    console.error(error);
    showError("No se pudo guardar el visitante. Revisa la conexión con la API local.");
  }
}

function handleEdit(id) {
  const visitor = state.visitors.find((item) => item.id === id);
  if (!visitor) return;

  state.editingId = id;
  fillForm(form, visitor);
  resetFormMode(form, state.editingId);
  document.getElementById("registro")?.scrollIntoView({ behavior: "smooth", block: "start" });
  document.getElementById("nombre")?.focus();
  updateStatus(`Editando el registro de ${visitor.nombre}.`);
}

function cancelEditing() {
  state.editingId = null;
  clearValidation(form);
  resetFormMode(form, state.editingId);
  updateStatus("Modo edición cancelado.");
}

async function handleDelete(id) {
  const confirmed = await confirmDelete();
  if (!confirmed) return;

  try {
    await deleteVisitor(id);
    showSuccess("Registro eliminado correctamente.");
    await loadVisitors();
  } catch (error) {
    console.error(error);
    showError("No se pudo eliminar el registro.");
  }
}

function getFilteredVisitors() {
  return state.visitors.filter((visitor) => {
    const haystack = [visitor.nombre, visitor.correo, visitor.telefono, visitor.interes, visitor.municipio]
      .join(" ")
      .toLowerCase();

    const matchesSearch = !state.search || haystack.includes(state.search);
    const matchesInterest = !state.interest || visitor.interes === state.interest;
    return matchesSearch && matchesInterest;
  });
}

function exportJson() {
  const records = getFilteredVisitors();
  downloadFile("visitantes-feria-rural.json", JSON.stringify(records, null, 2), "application/json;charset=utf-8");
  updateStatus("Exportación JSON generada con los registros filtrados.");
}

function exportCsv() {
  const records = getFilteredVisitors();
  const headers = ["nombre", "correo", "telefono", "municipio", "interes", "comentario", "fecha"];
  const rows = records.map((visitor) => headers.map((key) => csvCell(visitor[key])).join(","));
  const csv = [headers.join(","), ...rows].join("\n");
  downloadFile("visitantes-feria-rural.csv", csv, "text/csv;charset=utf-8");
  updateStatus("Exportación CSV generada con los registros filtrados.");
}

function csvCell(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

function render() {
  const filteredVisitors = getFilteredVisitors();
  renderVisitorsTable(filteredVisitors, { onDelete: handleDelete, onEdit: handleEdit });
  renderSummary(state.visitors);
  renderInterestChart(state.visitors);
}

init();
