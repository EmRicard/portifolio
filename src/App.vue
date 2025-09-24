<template>
  <div id="app">
    <AppHeader />
    <CarrosselHome />
  <router-view></router-view>
  </div>
</template>

<script>
import AppHeader from './components/AppHeader.vue';
import CarrosselHome from './components/CarrosselHome.vue';

export default {
  name: 'App',
  components: {
    AppHeader,
    CarrosselHome
  }
}
</script>

<style>

</style>