// /src/data/adminCredentials.js
// Configure admin credentials in .env (never hardcode secrets in source)
export const adminUser = {
    email: import.meta.env.VITE_ADMIN_EMAIL || "",
    password: import.meta.env.VITE_ADMIN_PASSWORD || ""
};
