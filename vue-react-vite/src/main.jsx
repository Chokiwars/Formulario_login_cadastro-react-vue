import React from "react";
import ReactDOM from "react-dom/client";
import ReactApp from "./ReactApp";
import mountVueApp from "./VueApp";

// React -> Login
ReactDOM.createRoot(document.getElementById("react-root")).render(
  <React.StrictMode>
    <ReactApp />
  </React.StrictMode>
);

// Vue -> Cadastro
mountVueApp();
