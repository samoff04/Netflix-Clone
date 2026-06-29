import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { queryClient } from "@/lib/queryClient";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <App />
        <Toaster position="top-center" toastOptions={{
          style: { background: "#1c1c1c", color: "#fff", border: "1px solid #333", borderRadius: "6px", fontSize: "13px" },
          success: { iconTheme: { primary: "#46d369", secondary: "#000" } },
          error: { iconTheme: { primary: "#e50914", secondary: "#fff" } },
        }} />
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>
);