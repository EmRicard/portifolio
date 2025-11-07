<template>
    <header class="navbar">
        <div class="navbar-brand">
            <router-link to="/">
                <span>Ricardo Cedraz</span>
            </router-link>
        </div>

        <nav class="navbar-nav">
            <router-link to="/contato">
                <button class="nav-button">
                    Contato
                </button>
            </router-link>
            <router-link to="/sobre">
                <button class="nav-button">
                    Sobre Mim
                </button>
            </router-link>
        </nav>
    </header>
</template>

<script>
export default {
    name: 'NavBar'
}
</script>

<style scoped>
/*
  Estilos de cores:
  Fundo: #0A0A0A
  Texto Principal: #F5F5F5
  Azul Vibrante: #00FFFF
*/

.navbar {

    background-color: #0A0A0A;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    padding: 1rem 5%;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
    z-index: 1000;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.navbar-brand a {
    text-decoration: none;
}

.navbar-brand span {
    color: #F5F5F5;
    font-size: 2rem;
    font-weight: bold;
    letter-spacing: 1px;
}

.nav-button {
    text-decoration: none;
    color: #F5F5F5;
    background-color: transparent;
    border: 2px solid #00FFFF;
    padding: 0.5rem 1rem;
    border-radius: 5px;
    font-weight: 600;
    transition: all 0.3s ease;
    cursor: pointer;
    margin: 10px;
}

.nav-button:hover {
    background-color: #FFC72C;
    color: #0A0A0A;
    box-shadow: 0 0 15px #FFC72C;
    border-color: #FFC72C;
}

.navbar-nav{
    display: flex;
    gap: 1rem;
    display: inline-block
}
</style>