import { createApp, ref } from "vue";

export default function mountVueApp() {
  const app = {
    setup() {
      const username = ref("");
      const email = ref("");
      const password = ref("");
      const msg = ref("");

      const register = () => {
        if (!username.value || !email.value || !password.value) {
          msg.value = "Preencha todos os campos!";
        } else {
          msg.value = "Usuário cadastrado com sucesso!";
        }
      };

      return { username, email, password, msg, register };
    },
    template: `
      <div style="background-color: #d4edda; padding: 20px; border-radius: 10px;">
        <h2>Cadastro (Vue)</h2>
        <input v-model="username" placeholder="Usuário" /><br /><br />
        <input v-model="email" placeholder="Email" /><br /><br />
        <input type="password" v-model="password" placeholder="Senha" /><br /><br />
        <button @click="register">Cadastrar</button>
        <p>{{ msg }}</p>
      </div>
    `
  };

  createApp(app).mount("#vue-root");
}
