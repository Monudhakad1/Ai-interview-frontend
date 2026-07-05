// Central place to read backend config.
// Set VITE_API_BASE_URL in a .env file at project root (copy .env.example -> .env)
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

// Set VITE_USE_MOCK=true in .env to run the UI without a backend (fake AI replies).
// Flip to false once your Spring Boot + Spring AI backend is ready.
export const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";
