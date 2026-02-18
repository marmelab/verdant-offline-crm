import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app";
import { seedData } from "./lib/seed";
import "./index.css";

// Seed data on first load
seedData();

document.addEventListener("DOMContentLoaded", () => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
