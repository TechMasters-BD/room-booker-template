// A small client for the Room Booker API. Every call goes to /api.
// Errors come back as { detail } and are thrown as ApiError with the status.

export class ApiError extends Error {
  constructor(status, detail) {
    super(detail);
    this.status = status;
  }
}

export function makeApi(user, fetchImpl = (...a) => fetch(...a)) {
  async function call(method, path, body) {
    const headers = { "Content-Type": "application/json" };
    if (user) headers["X-User"] = user;
    const res = await fetchImpl(`/api${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (res.status === 204) return null;
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new ApiError(res.status, data.detail || `Request failed (${res.status})`);
    return data;
  }
  return {
    health: () => call("GET", "/health"),
    // Units add their calls here, for example listRooms and createBooking.
  };
}

export function messageFor(err) {
  if (!(err instanceof ApiError)) return "Could not reach the server. Is the backend running?";
  return err.message;
}
