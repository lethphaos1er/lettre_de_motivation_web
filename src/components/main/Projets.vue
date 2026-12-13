<script setup>
import { projets } from '../../scripts/Projects.js'
import AnimatedTitle from '@/components/AnimatedTitle.vue'
</script>

<template>
    <section
        id="projets"
        aria-labelledby="projets-titre"
    >
        <h2 id="projets-titre">
            <AnimatedTitle text="Projets" />
        </h2>

        <ul class="projects-grid">
            <li
                v-for="projet in projets"
                :key="projet.url"
                class="project-card"
            >
                <a
                    class="project-card-content"
                    :href="projet.url"
                    target="_blank"
                    rel="noopener"
                >
                    <h3 class="project-name">
                        {{ projet.name }}
                    </h3>

                    <p class="project-type">
                        {{ projet.type }}
                    </p>

                    <p class="project-description">
                        {{ projet.description }}
                    </p>
                </a>
            </li>
        </ul>
    </section>
</template>