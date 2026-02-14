const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

// usuario e senha
const usuario = "admin";
const senha = "1234";

// tela de login
app.get("/", (req, res) => {
  res.send(`
    <h1>Login</h1>
    <form method="POST" action="/login">
      <input name="usuario" placeholder="Usuario"><br><br>
      <input type="password" name="senha" placeholder="Senha"><br><br>
      <button>Entrar</button>
    </form>
  `);
});

// verificar login
app.post("/login", (req, res) => {
  if (req.body.usuario === usuario && req.body.senha === senha) {
    res.send("<h1>Entrou no Admin 🎉</h1>");
  } else {
    res.send("<h1>Errou 😭</h1><a href='/'>Voltar</a>");
  }
});

// iniciar servidor
app.listen(3000, () => {
  console.log("Abre no navegador: http://localhost:3000");
});