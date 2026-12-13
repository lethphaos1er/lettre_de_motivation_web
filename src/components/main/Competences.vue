<script setup>
import AnimatedTitle from '@/components/AnimatedTitle.vue'
</script>

<template>
    <section
        id="competences"
        aria-labelledby="competences-titre"
    >
        <h2 id="competences-titre">
            <AnimatedTitle text="Compétences techniques" />
        </h2>

        <h3>Développement frontend</h3>

        <ul>
            <li>HTML5 sémantique et accessible</li>
            <li>CSS3, responsive design et mobile-first</li>
            <li>JavaScript et Vue.js 3</li>
        </ul>

        <h3>Développement backend</h3>

        <ul>
            <li>PHP 8 et Laravel 13</li>
            <li>MySQL et modélisation relationnelle</li>
            <li>API REST et intégration de données</li>
            <li>Authentification, autorisations et validations</li>
        </ul>

        <h3>Outils et environnement de développement</h3>

        <ul>
            <li>Inertia.js, Pinia et Vite</li>
            <li>Git, GitHub et GitLab</li>
            <li>PHPUnit, Pest et tests fonctionnels</li>
        </ul>

        <h3>Conception et qualité</h3>

        <ul>
            <li>UI/UX et principes de Gestalt</li>
            <li>Accessibilité web</li>
            <li>Organisation et maintenance du code</li>
        </ul>

        <h3>Connaissances complémentaires</h3>

        <ul>
            <li>Python</li>
            <li>WordPress et ACF</li>
        </ul>
    </section>
</template>