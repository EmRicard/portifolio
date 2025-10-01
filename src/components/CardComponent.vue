<template>
    <section class="hero-section">
        <div class="hero-text-container">
            <p class="greeting" :style="{ color: secondaryHighlight }">Olá, eu sou um...</p>

            <h1 class="hero-title">
                Desenvolvedor <br>
                <span class="highlight-cyan">{{ dynamicText }}</span>
                <span class="highlight-cyan cursor">|</span>
            </h1>

            <div class="taglines">
                <p class="tagline">"Transformando ideias em interfaces incríveis."</p>
                <p class="tagline tagline-secondary">
                    "Código limpo, performance máxima e experiência de usuário no centro."
                </p>
            </div>

            <a href="#projetos" class="cta-button">Ver Projetos</a>
        </div>

        <div class="hero-image-container">
            <img src="../assets/img/perfil.jpg" alt="Sua Foto" class="profile-photo" />
        </div>
    </section>
</template>

<script>
// Trecho do <script> em <HeroSection.vue>

export default {
    name: 'HeroSection',
    data() {
        return {
            // Cores da paleta
            primaryHighlight: '#00FFFF',
            secondaryHighlight: '#FFC72C',

            // Variáveis para a Animação
            textos: ['Front-End', 'Back-End', 'Full Stack'], // Os textos a serem exibidos
            dynamicText: '', // O texto atualmente visível
            textIndex: 0, // Índice do texto atual (começa em Front-End)
            charIndex: 0, // Índice do caractere atual
            isDeleting: false, // Flag para saber se está apagando ou escrevendo
            typingSpeed: 100, // Velocidade de digitação (ms)
            deletingSpeed: 50, // Velocidade de exclusão (ms)
            delayBetweenTexts: 1500, // Pausa antes de começar a apagar (ms)
            timeoutId: null
        };
    },
    mounted() {
        // Inicia a animação quando o componente é montado
        this.typeEffect();
    },
    beforeUnmount() {
        // Limpa o timeout para evitar vazamento de memória ao sair da página
        clearTimeout(this.timeoutId);
    },
    methods: {
        typeEffect() {
            const currentText = this.textos[this.textIndex];

            let speed = this.typingSpeed;

            if (this.isDeleting) {
                // Modo Apagando: Reduz o texto dinâmico em 1 caractere
                this.dynamicText = currentText.substring(0, this.charIndex - 1);
                this.charIndex--;
                speed = this.deletingSpeed; // Apaga mais rápido
            } else {
                // Modo Escrevendo: Adiciona 1 caractere
                this.dynamicText = currentText.substring(0, this.charIndex + 1);
                this.charIndex++;
            }

            // --- Verificação de Fim de Ação ---

            // 1. Terminou de Escrever
            if (!this.isDeleting && this.charIndex === currentText.length) {
                speed = this.delayBetweenTexts; // Pausa no final do texto
                this.isDeleting = true; // Próxima ação é apagar
            }
            // 2. Terminou de Apagar
            else if (this.isDeleting && this.charIndex === 0) {
                this.isDeleting = false; // Próxima ação é escrever
                this.textIndex = (this.textIndex + 1) % this.textos.length; // Move para o próximo texto
                speed = 500; // Pequena pausa antes de começar a escrever o próximo
            }

            // Agenda a próxima chamada recursiva
            this.timeoutId = setTimeout(this.typeEffect, speed);
        }
    }
};
</script>

<style scoped>

@keyframes slideInFromRight {
    0% {
        opacity: 0;
        transform: translateX(50px);
    }

    100% {
        opacity: 1;
        transform: translateX(0);
    }
}

.hero-section {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 4rem;
    min-height: 80vh;
    padding: 8rem 5% 4rem;
    background-color: #0A0A0A;
    align-items: center;
}


.hero-text-container {
    color: #F5F5F5;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.greeting {
    font-size: 2rem;
    font-weight: 500;
    color: #FFC72C;
    font: 'Space Mono', monospace;
}

.hero-title {
    font-size: 4rem;
    font-weight: 800;
    line-height: 1.1;
    margin: 0;
}

.highlight-cyan {
    color: #00FFFF;
}

.taglines {
    margin-top: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.tagline {
    font-size: 1.1rem;
    color: #F5F5F5;
}

.tagline-secondary {
    color: #797373;
    font-style: italic;
    margin-top: 0.5rem;
}

.cta-button {
    text-decoration: none;
    background-color: #00FFFF;
    color: #0A0A0A;
    padding: 0.8rem 2rem;
    border-radius: 5px;
    font-weight: bold;
    font-size: 1.1rem;
    margin-top: 2rem;
    align-self: flex-start;
    transition: background-color 0.3s, box-shadow 0.3s;
}

.cta-button:hover {
    background-color: #FFC72C;
    box-shadow: 0 0 15px #FFC72C;
}

.hero-image-container {
    display: flex;
    justify-content: center;
    align-items: center;
}

.profile-photo {
    width: 100%;
    max-width: 300px;
    height: 300px;
    object-fit: cover;
    border-radius: 50%;
    border: 4px solid #00FFFF;
    opacity: 0;
    animation: slideInFromRight 0.8s ease-out 0.5s forwards;
}

@media (max-width: 768px) {
    .hero-section {
        grid-template-columns: 1fr;
        text-align: center;
        padding: 6rem 5% 4rem;
    }

    .hero-title {
        font-size: 2.5rem;
    }

    .hero-text-container {
        gap: 1rem;
        align-items: center;
    }

    .cta-button {
        align-self: center;
    }

    .profile-photo {
        margin-top: 2rem;
        max-width: 200px;
        height: 200px;
    }
}
</style>