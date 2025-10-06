<template>
    <div class="home">
        <CardComponent />
        <ProjectsSection />
    </div>
</template>

<script>
import { defineComponent } from 'vue';
import CardComponent from '@/components/CardComponent.vue';
import ProjectsSection from '@/components/ProjectsSection.vue';

export default defineComponent({
    name: 'HomeView',
    components: {
        CardComponent,
        ProjectsSection
    }
});
</script>
