<template>
    <ContactForm />
</template>

<script>
import { defineComponent } from 'vue';
import ContactForm from '@/components/ContactForm.vue';

export default defineComponent({
    name: 'ContatoView',
    components: {
        ContactForm
    }   
});
</script>