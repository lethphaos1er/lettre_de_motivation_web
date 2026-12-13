<script setup>
import AnimatedTitle from '@/components/AnimatedTitle.vue'
</script>

<template>
    <!-- Lettre de motivation -->

    <section
        class="letter-section"
        id="lettre"
        aria-labelledby="lettre-title"
    >
        <h1 id="lettre-title">
            <AnimatedTitle text="Lettre de motivation" />
        </h1>

        <div class="letter-contact">
            <span class="letter-pill">
                📍 <strong>Vottem</strong>
            </span>

            <a
                class="letter-pill"
                href="tel:+32472396247"
            >
                📞 <strong>0472/39.62.47</strong>
            </a>

            <a
                class="letter-pill"
                href="mailto:catoul.cedric@protonmail.com"
            >
                ✉️ <strong>catoul.cedric@protonmail.com</strong>
            </a>

            <a
                class="letter-pill"
                href="https://catoul-cedric-dev.netlify.app/"
                target="_blank"
                rel="noopener"
            >
                🌐 <strong>Portfolio</strong>
            </a>

            <span class="letter-pill">
                QR Code→
            </span>
        </div>

        <div class="letter-card">
            <p>
                Dans le cadre de ma formation en développement web
                à l’EAFC de Fléron, je suis actuellement à la recherche
                d’un stage d’une durée minimale de 200 heures.
            </p>

            <p>
                Je suis disponible du lundi au vendredi, à l’exception
                du mardi (jour de cours), et peux débuter rapidement.
                Le stage peut être effectué en présentiel ou à distance,
                selon vos besoins.
            </p>

            <p>
                Travailler directement avec une personne expérimentée
                représente pour moi une réelle opportunité d’apprentissage
                concret et efficace. Je possède de bonnes bases en HTML,
                CSS et JavaScript, ainsi qu’une familiarité avec Git,
                la création d’interfaces simples et la résolution de
                problèmes techniques. Autonome et à l’écoute, je sais
                m’adapter à votre rythme de travail.
            </p>

            <p>
                Je serais ravi d’échanger avec vous afin de discuter
                de vos projets et de la manière dont je pourrais vous
                apporter un soutien utile au quotidien.
            </p>
        </div>
    </section>

    <!-- Compétences techniques -->

    <section
        class="letter-section"
        id="competences"
        aria-labelledby="competences-title"
    >
        <h2 id="competences-title">
            <AnimatedTitle text="Compétences techniques :" />
        </h2>

        <div class="letter-card">
            <h3>Frontend</h3>

            <ul>
                <li>-HTML5 : bonne connaissance</li>
                <li>-CSS3 : bonne connaissance</li>
                <li>-Tailwind : connaissance générale</li>
                <li>-JS : connaissance basic</li>
                <li>-Python : appris en autodidacte</li>
                <li>-JAVA : connaissance très basique</li>
            </ul>

            <h3>Backend :</h3>

            <ul>
                <li>-MVC : utilisation du modèle MVC</li>
                <li>-POO : connaissance basique en cours d’apprentissage</li>
                <li>-Laravel : connaissance basique en Laravel12 en cours d’apprentissage</li>
                <li>-MYSQL : utilisation régulière</li>
            </ul>

            <h3>Outils</h3>

            <ul>
                <li>-Git : utilisation de Git dans le cadre de l’hébergement des projets</li>
                <li>-VS Code : utilisation principale</li>
                <li>-Dbeaver : utiliser qu’une seule fois pour le moment</li>
            </ul>
        </div>
    </section>
</template>