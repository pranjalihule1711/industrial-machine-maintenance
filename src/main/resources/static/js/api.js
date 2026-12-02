/* ===========================================================
   API layer - every request to the Spring Boot backend goes here
   =========================================================== */

// Leave empty when the frontend is served by Spring Boot itself (same origin).
// If you open index.html from somewhere else, set e.g. 'http://localhost:8080'
// (you would then also have to enable CORS in the backend).
const API_BASE = '';

class ApiError extends Error {
  constructor(message, status, fieldErrors) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors || null;   // { fieldName: "message" } from bean validation
  }
}

async function request(method, path, body) {
  const options = { method, headers: { Accept: 'application/json' } };
  if (body !== undefined) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(API_BASE + path, options);
  } catch (e) {
    throw new ApiError('Cannot reach the server. Is the Spring Boot app running?', 0);
  }

  if (response.status === 204) return null;          // DELETE -> no content

  const text = await response.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (e) { /* not JSON */ }

  if (!response.ok) {
    // GlobalExceptionHandler returns {status, message} or {status, errors:{field:msg}}
    const fieldErrors = data && data.errors ? data.errors : null;
    const message = fieldErrors
      ? 'Please fix the highlighted fields.'
      : (data && data.message) || `Request failed (${response.status})`;
    throw new ApiError(message, response.status, fieldErrors);
  }
  return data;
}

const api = {
  get:    (path)       => request('GET', path),
  post:   (path, body) => request('POST', path, body),
  put:    (path, body) => request('PUT', path, body),
  patch:  (path)       => request('PATCH', path),
  delete: (path)       => request('DELETE', path),
};
