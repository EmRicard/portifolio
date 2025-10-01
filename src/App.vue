<script>
import AppHeader from './components/AppHeader.vue';
import CardComponent from './components/CardComponent.vue';
import ProjectsSection from './components/ProjectsSection.vue';

export default {
  name: 'App',
  components: {
    AppHeader,
    CardComponent,
    ProjectsSection
  }
}
</script>

<template>
  <div id="app">
    <AppHeader />
    <CardComponent />
    <ProjectsSection />
    <router-view></router-view>
  </div>
</template>



<style>

</style>