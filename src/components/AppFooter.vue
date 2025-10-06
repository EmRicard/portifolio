<template>
  <footer class="portfolio-footer">
    <div class="footer-content">
      <p>&copy; {{ currentYear }} Ricardo Cedraz | Desenvolvido com Vue.js</p>
      <div class="social-links">
        <a href="https://github.com/EmRicard" target="_blank" aria-label="GitHub">
          <i class="fab fa-github"></i>
        </a>
        <a href="[Seu Link do LinkedIn]" target="_blank" aria-label="LinkedIn">
          <i class="fab fa-linkedin-in"></i>
        </a>
        <a href="mailto:[Seu Email]" aria-label="Email">
          <i class="fas fa-envelope"></i>
        </a>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter',
  data() {
    return {
      currentYear: new Date().getFullYear()
    }
  }
}
</script>

<style scoped>
:root {
  --primary-highlight: #00FFFF; 
  --secondary-highlight: #FFC72C; 
  --text-color: #f0f0f0; 
  --background-dark: #0A0A0A; 
}

.portfolio-footer {
  width: 100%;
  padding: 20px 0;
  background-color: #0A0A0A;
  color: var(--background-dark);
  text-align: center;
  margin-top: auto; 
  box-shadow: 0 -2px 5px rgba(0, 0, 0, 0.1);
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
}

.footer-content p {
  color: #F5F5F5;
  margin-bottom: 10px;
  font-size: 0.9rem;
}

.social-links a {
  color: #F5F5F5; 
  margin: 0 10px;
  font-size: 1.5rem;
  transition: color 0.3s ease;
}

.social-links a:hover {
  color: var(--primary-highlight); 
  transform: scale(1.1);
}

@media (min-width: 600px) {
  .footer-content {
    flex-direction: row;
    padding: 0 20px;
  }
  .footer-content p {
    margin-bottom: 0;
  }
}
</style>