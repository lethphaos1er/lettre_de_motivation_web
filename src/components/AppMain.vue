<script setup>
import Intro from '@/components/main/Intro.vue'
import Parcours from '@/components/main/Parcours.vue'
import Competences from '@/components/main/Competences.vue'
import Projets from '@/components/main/Projets.vue'
import AnimatedTitle from '@/components/AnimatedTitle.vue'
</script>

<template>
    <header class="page-header">
        <h1>
            <AnimatedTitle text="Développeur web junior" />
        </h1>
    </header>

    <Intro />

    <Parcours />

    <Competences />

    <Projets />
</template>