const API_URL = "http://localhost:3001";
const RESOURCE = "visitantes";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(detail || `Error HTTP ${response.status}`);
  }

  if (response.status === 204) return null;
  return response.json();
}

export async function getVisitors() {
  const visitors = await request(`/${RESOURCE}`);
  return visitors.sort((a, b) => new Date(b.fecha || 0) - new Date(a.fecha || 0));
}

export async function createVisitor(visitor) {
  return request(`/${RESOURCE}`, {
    method: "POST",
    body: JSON.stringify(visitor)
  });
}

export async function updateVisitor(id, visitor) {
  return request(`/${RESOURCE}/${id}`, {
    method: "PUT",
    body: JSON.stringify(visitor)
  });
}

export async function deleteVisitor(id) {
  await request(`/${RESOURCE}/${id}`, {
    method: "DELETE"
  });
  return true;
}

export { API_URL };
