async function call(path, options = {}) {
  const res = await fetch(`/api${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...options
  });
  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try { msg = (await res.json()).error || msg; } catch { /* no body */ }
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

export const getMe = () => call("/auth/me");
export const signUp = (name, email, password) => call("/auth/signup", { method: "POST", body: JSON.stringify({ name, email, password }) });
export const signIn = (email, password) => call("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
export const logout = () => call("/auth/logout", { method: "POST" });
export const getProgress = () => call("/progress");
export const putProgress = (checked) => call("/progress", { method: "PUT", body: JSON.stringify({ checked }) });
export const mergeProgress = (checked) => call("/progress/merge", { method: "POST", body: JSON.stringify({ checked }) });
export const updateName = (name) => call("/auth/me", { method: "PATCH", body: JSON.stringify({ name }) });
