import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { SnackbarProvider } from "./context/SnackbarContext";
import { ToastProvider  } from "./context/ToastContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SnackbarProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </SnackbarProvider>
  </StrictMode>
);
