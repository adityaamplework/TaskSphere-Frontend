/**
 * TaskSphere - Generic API Client
 */

function getApiConfig() {
  if (typeof window !== "undefined" && window.API_CONFIG) {
    return window.API_CONFIG;
  }
  return {
    FULL_BASE_URL: "http://localhost:8000/api/v1",
    TIMEOUT: 15000,
  };
}

function buildAuthHeaders(extraHeaders = {}, includeAuth = true) {
  const token =
    typeof localStorage !== "undefined"
      ? localStorage.getItem("access_token")
      : null;

  return {
    "Content-Type": "application/json",
    ...(includeAuth && token ? { Authorization: `Bearer ${token}` } : {}),
    ...extraHeaders,
  };
}

async function parseResponseBody(response) {
  if (response.status === 204) return null;
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return response.json();
  }
  const text = await response.text();
  return text ? { message: text } : null;
}

async function request(
  endpoint,
  { method = "GET", body = null, headers = {}, auth = true } = {}
) {
  const cfg = getApiConfig();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), cfg.TIMEOUT);

  try {
    const response = await fetch(`${cfg.FULL_BASE_URL}${endpoint}`, {
      method,
      headers: buildAuthHeaders(headers, auth),
      body: body ? JSON.stringify(body) : null,
      signal: controller.signal,
    });

    const data = await parseResponseBody(response);

    if (!response.ok) {
      throw {
        status: response.status,
        message: (data && (data.detail || data.message)) || `API Error (${response.status})`,
        data,
      };
    }

    return data;
  } catch (error) {
    if (error && error.name === "AbortError") {
      throw { status: 408, message: "Request timeout" };
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

function buildQueryString(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      search.set(key, String(value).trim());
    }
  });
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

const api = {
  buildQueryString,
  get: (endpoint, options = {}) => request(endpoint, { ...options, method: "GET" }),
  post: (endpoint, body, options = {}) => request(endpoint, { ...options, method: "POST", body }),
  put: (endpoint, body, options = {}) => request(endpoint, { ...options, method: "PUT", body }),
  patch: (endpoint, body, options = {}) => request(endpoint, { ...options, method: "PATCH", body }),
  delete: (endpoint, options = {}) => request(endpoint, { ...options, method: "DELETE" }),
};

api.getAuthHeaders = buildAuthHeaders;

if (typeof window !== "undefined") {
  window.api = api;
}
