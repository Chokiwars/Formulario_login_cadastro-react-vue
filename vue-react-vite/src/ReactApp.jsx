import React, { useState } from "react";

export default function ReactApp() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = () => {
    if (!user || !pass) {
      setMsg("Preencha todos os campos!");
    } else {
      setMsg("Login realizado com sucesso!");
    }
  };

  return (
    <div style={{ backgroundColor: "#cce5ff", padding: "20px", borderRadius: "10px" }}>
      <h2>Login (React)</h2>
      <input
        type="text"
        placeholder="Usuário"
        value={user}
        onChange={(e) => setUser(e.target.value)}
      /><br /><br />
      <input
        type="password"
        placeholder="Senha"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
      /><br /><br />
      <button onClick={handleLogin}>Entrar</button>
      <p>{msg}</p>
    </div>
  );
}
