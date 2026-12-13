<script setup>
import Intro from '@/components/main/Intro.vue'
import Parcours from '@/components/main/Parcours.vue'
import Projets from '@/components/main/Projets.vue'
import AnimatedTitle from '@/components/AnimatedTitle.vue'
</script>

<template>
    <header class="page-header">
        <h1>
            <AnimatedTitle text="Site de présentation" />
        </h1>

        <p class="subtitle">Catoul Cedric</p>
    </header>

    <Intro />

    <Parcours />

    <Projets />
</template>