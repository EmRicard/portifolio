<template>
  <div class="contact-container">
    <h2 class="contact-title">
      Entre em <span class="highlight-cyan">Contato</span>
    </h2>
    <p class="contact-subtitle">
      Tem uma ideia de projeto ou apenas quer dizer oi? Envie uma mensagem!
    </p>

    <form @submit.prevent="submitForm" class="contact-form">
      
      <div class="form-group">
        <label for="name">Seu Nome</label>
        <input type="text" id="name" v-model="formData.name" required>
      </div>

      <div class="form-group">
        <label for="email">Seu Melhor Email</label>
        <input type="email" id="email" v-model="formData.email" required>
      </div>

      <div class="form-group">
        <label for="message">Mensagem</label>
        <textarea id="message" v-model="formData.message" rows="5" required></textarea>
      </div>

      <button type="submit" class="submit-button">
        Enviar Mensagem
      </button>
    </form>
    
    <p v-if="successMessage" class="success-message">{{ successMessage }}</p>
    <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>

  </div>
</template>

<script>
export default {
  name: 'ContactForm',
  data() {
    return {
      formData: {
        name: '',
        email: '',
        message: ''
      },
      successMessage: '',
      errorMessage: ''
    }
  },
  methods: {
    submitForm() {
      // 1. Limpa mensagens anteriores
      this.successMessage = '';
      this.errorMessage = '';

      // NOTA IMPORTANTE:
      // Em um portfólio real, você precisa de um BACK-END (como Node/Express, 
      // Serverless Functions, ou um serviço como Formspree/Netlify Forms) 
      // para realmente enviar o e-mail.
      
      console.log('Dados a enviar:', this.formData);

      // Simulação de envio bem-sucedido
      this.successMessage = 'Obrigado! Sua mensagem foi enviada com sucesso.';
      
      // Limpar o formulário após o "envio"
      this.formData = { name: '', email: '', message: '' };
      
      // Se fosse um envio real (exemplo com fetch):
      /*
      fetch('SUA_API_ENDPOINT_DE_CONTATO', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.formData)
      })
      .then(response => {
        if (!response.ok) throw new Error('Falha ao enviar.');
        this.successMessage = 'Mensagem enviada!';
      })
      .catch(error => {
        this.errorMessage = 'Erro ao enviar. Tente novamente ou use meu LinkedIn.';
      });
      */
    }
  }
}
</script>

<style scoped>
/* Cores: #0A0A0A (Fundo), #00FFFF (Ciano), #F5F5F5 (Texto), #1a1a1a (Cinza Card) */

.contact-container {
  background-color: #1a1a1a; /* Fundo do card em cinza escuro */
  justify-content: center;
  padding: 3rem;
  border-radius: 10px;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 0 30px rgba(0, 255, 255, 0.2); /* Brilho Ciano Sutil */
}

.contact-title {
  color: #F5F5F5;
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.highlight-cyan {
  color: #00FFFF;
}

.contact-subtitle {
  color: #f5f5f5;
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group label {
  display: block;
  color: #FFC72C; /* Labels em Dourado/Amarelo */
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.8rem;
  background-color: #0A0A0A; /* Fundo dos campos de entrada bem escuro */
  border: 1px solid #333333; /* Borda cinza sutil */
  color: #F5F5F5;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.3s, box-shadow 0.3s;
}

/* Foco nos campos */
.form-group input:focus,
.form-group textarea:focus {
  border-color: #00FFFF; /* Borda Ciano Vibrante no foco */
  outline: none;
  box-shadow: 0 0 5px #00FFFF;
}

.submit-button {
  background-color: #00FFFF;
  color: #0A0A0A;
  padding: 1rem;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s, box-shadow 0.3s;
  margin-top: 1rem;
}

.submit-button:hover {
  background-color: #FFC72C; /* Dourado/Amarelo no hover */
  box-shadow: 0 0 15px #FFC72C;
}

.success-message {
  color: #00FFFF;
  margin-top: 1rem;
  text-align: center;
}
.error-message {
  color: #FFC72C;
  margin-top: 1rem;
  text-align: center;
}
</style>