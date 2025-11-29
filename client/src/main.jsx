import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // even if empty, safe to keep

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
