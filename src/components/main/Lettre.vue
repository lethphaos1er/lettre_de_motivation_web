<script setup>
import AnimatedTitle from '@/components/AnimatedTitle.vue'
</script>

<template>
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
                📍 <strong>Vottem — Liège</strong>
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
        </div>

        <div class="letter-card">
            <p>
                Madame, Monsieur,
            </p>

            <p>
                Après plusieurs années d'expérience dans le commerce,
                notamment à des postes de responsabilité et
                d'encadrement, j'ai choisi de me reconvertir dans
                le développement web. Je recherche aujourd'hui une
                opportunité professionnelle en tant que développeur
                web junior, afin de mettre mes compétences en pratique
                et de poursuivre mon évolution technique.
            </p>

            <p>
                Ma formation à l'EAFC Fléron et mon expérience
                en entreprise chez GDI m'ont permis de développer
                des compétences en frontend et en backend,
                principalement autour de PHP, Laravel, Vue.js
                et des bases de données relationnelles.
                J'ai notamment participé au développement d'une
                application de commandes multi-magasins intégrant
                des API externes et répondant à différentes
                contraintes métier.
            </p>

            <p>
                La réalisation de PersonaeHub, mon projet de fin
                d'études, m'a également permis d'aborder l'ensemble
                du cycle de développement d'une application web :
                conception, modélisation des données, développement
                des fonctionnalités, sécurité, tests et maintenance.
                Je continue à faire évoluer cette application
                afin d'approfondir mes connaissances et d'améliorer
                mes pratiques de développement.
            </p>

            <p>
                Mon expérience professionnelle antérieure constitue
                un atout complémentaire. Les responsabilités que
                j'ai exercées dans le commerce m'ont appris à
                travailler en équipe, à gérer les priorités,
                à résoudre des problèmes et à m'adapter aux
                contraintes opérationnelles.
            </p>

            <p>
                Conscient que le développement informatique exige
                un apprentissage continu, je souhaite intégrer
                une équipe au sein de laquelle je pourrai
                progresser, partager mes connaissances et contribuer
                concrètement à la réalisation de projets.
            </p>

            <p>
                Je serais heureux de pouvoir vous rencontrer afin
                d'échanger sur mon parcours, mes compétences
                et ma motivation.
            </p>

            <p>
                Je vous prie d'agréer, Madame, Monsieur,
                l'expression de mes salutations distinguées.
            </p>

            <p>
                <strong>Cédric Catoul</strong>
            </p>
        </div>
    </section>
</template>