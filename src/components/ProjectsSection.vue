<template>
    <section id="projetos" class="projects-section">
        <h2 class="section-title">Meus Projetos Recentes</h2>

        <div class="projects-grid">

            <div v-for="projeto in projetos" :key="projeto.id" class="project-card">

                <div class="project-image-container">
                    <img :src="projeto.imageUrl" :alt="projeto.title" class="project-image" />
                </div>

                <div class="project-info">
                    <h3 class="project-title">{{ projeto.title }}</h3>
                    <p class="project-description">{{ projeto.description }}</p>

                    <div class="project-links">
                        <a :href="projeto.linkLive" target="_blank" class="link-button live-link">
                            Ver Projeto
                        </a>
                        <a :href="projeto.linkRepo" target="_blank" class="link-button repo-link">
                            Código
                        </a>
                    </div>
                </div>

            </div>
        </div>
    </section>
</template>

<script>
export default {
    name: 'ProjectsSection',
    data() {
        return {
            // ARRAY DE DADOS DOS PROJETOS
            // Substitua com os dados e links reais dos seus projetos
            projetos: [
                { id: 1, title: 'E-commerce Moderno', description: 'Sistema de loja virtual construído com Vuex para gerenciamento de estado.', imageUrl: '/img/project-ecommerce.jpg', linkLive: '#', linkRepo: '#' },
                { id: 2, title: 'Dashboard Interativo', description: 'Visualização de dados complexos com gráficos dinâmicos usando Chart.js.', imageUrl: '/img/project-dashboard.jpg', linkLive: '#', linkRepo: '#' },
                { id: 3, title: 'Blog Pessoal (CMS)', description: 'Implementação de um frontend dinâmico consumindo uma API Headless CMS.', imageUrl: '/img/project-blog.jpg', linkLive: '#', linkRepo: '#' },
                { id: 4, title: 'App de Tarefas (PWA)', description: 'Progressive Web App com funcionalidade offline e persistência de dados.', imageUrl: '/img/project-todo.jpg', linkLive: '#', linkRepo: '#' },
                { id: 5, title: 'Landing Page de SaaS', description: 'Design responsivo e animações em uma landing page de alta conversão.', imageUrl: '/img/project-saas.jpg', linkLive: '#', linkRepo: '#' },
                { id: 6, title: 'Clone de UI Complexa', description: 'Recriação de uma interface de usuário famosa para estudo de CSS avançado.', imageUrl: '/img/project-clone.jpg', linkLive: '#', linkRepo: '#' },
            ]
        };
    }
}
</script>

<style scoped>

.projects-section {
    background-color: #0A0A0A;
    padding: 4rem 5%;
    min-height: 100vh;
}

.section-title {
    color: #F5F5F5;
    text-align: center;
    font-size: 2.5rem;
    margin-bottom: 3rem;
    border-bottom: 3px solid #00FFFF;
    display: inline-block;
    padding-bottom: 0.5rem;
}

.projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.project-card {
    background-color: #1a1a1a;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
    transition: transform 0.3s, box-shadow 0.3s;
}

.project-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.6), 0 0 10px #00FFFF;
}

.project-image-container {
    height: 300px;
    overflow: hidden;
}

.project-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
}

.project-card:hover .project-image {
    transform: scale(1.05);
}

.project-info {
    padding: 1.5rem;
}

.project-title {
    color: #FFC72C;
    font-size: 1.5rem;
    margin-top: 0;
    margin-bottom: 0.5rem;
}

.project-description {
    color: #f5f5f5d0;
    font-size: 0.95rem;
    margin-bottom: 1.5rem;
    min-height: 40px;
}

.project-links {
    display: flex;
    gap: 1rem;
}

.link-button {
    text-decoration: none;
    padding: 0.6rem 1rem;
    border-radius: 4px;
    font-weight: 600;
    transition: all 0.3s;
    font-size: 0.9rem;
    text-align: center;
    flex-grow: 1;
}

.live-link {
    background-color: #00FFFF;
    color: #0A0A0A;
}

.live-link:hover {
    background-color: #FFC72C;
    box-shadow: 0 0 8px #FFC72C;
}

.repo-link {
    background-color: transparent;
    border: 2px solid #333333;
    color: #F5F5F5;
}

.repo-link:hover {
    border-color: #00FFFF;
    color: #00FFFF;
    background-color: #1a1a1a;
}

@media (max-width: 1024px) {
    .projects-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 600px) {
    .projects-grid {
        grid-template-columns: 1fr;
    }
}
</style>