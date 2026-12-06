import React from "react";
import { BrowserRouter } from "react-router"
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.querySelector("#root")).render(
    <BrowserRouter basename={import.meta.env.BASE_URL}>
        basename={import.meta.env.BASE_URL}
        <App />
    </BrowserRouter>
);
