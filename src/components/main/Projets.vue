<script setup>
import {
    ref,
    onMounted,
    onBeforeUnmount
} from 'vue'

import { projets } from '../../scripts/Projects.js'
import AnimatedTitle from '@/components/AnimatedTitle.vue'

const projectsGrid = ref(null)

let resizeObserver = null

function updateBorder(card) {
    const styles = getComputedStyle(card)

    const borderWidth = parseFloat(
        styles.getPropertyValue('--card-border-width')
    )

    const borderRadius = parseFloat(
        styles.getPropertyValue('--border-radius-md')
    )

    const segmentLength = parseFloat(
        styles.getPropertyValue('--card-border-segment-length')
    )

    const speed = parseFloat(
        styles.getPropertyValue('--card-border-speed')
    )

    const bounds = card.getBoundingClientRect()

    const width = bounds.width - borderWidth
    const height = bounds.height - borderWidth

    if (width <= 0 || height <= 0) return

    const radius = Math.max(
        0,
        Math.min(
            borderRadius - borderWidth / 2,
            width / 2,
            height / 2
        )
    )

    const svg = card.querySelector('.project-card-border')

    if (!svg) return

    const rectangles = svg.querySelectorAll('rect')

    rectangles.forEach(rectangle => {
        rectangle.setAttribute('x', borderWidth / 2)
        rectangle.setAttribute('y', borderWidth / 2)
        rectangle.setAttribute('width', width)
        rectangle.setAttribute('height', height)
        rectangle.setAttribute('rx', radius)
    })

    const perimeter = rectangles[0].getTotalLength()

    if (perimeter <= 0) return

    const length = Math.min(
        segmentLength,
        perimeter / 2
    )

    card.style.setProperty(
        '--card-border-perimeter',
        `${perimeter}px`
    )

    card.style.setProperty(
        '--card-border-dash-length',
        `${length}px`
    )

    card.style.setProperty(
        '--card-border-half-perimeter',
        `${perimeter / 2}px`
    )

    card.style.setProperty(
        '--card-border-animation-duration',
        `${perimeter / speed}s`
    )

    card.dataset.borderReady = 'true'
}

onMounted(() => {
    if (!projectsGrid.value) return

    const cards = projectsGrid.value.querySelectorAll(
        '.project-card'
    )

    resizeObserver = new ResizeObserver(entries => {
        entries.forEach(entry => {
            updateBorder(entry.target)
        })
    })

    cards.forEach(card => {
        updateBorder(card)
        resizeObserver.observe(card, {
            box: 'border-box'
        })
    })
})

onBeforeUnmount(() => {
    resizeObserver?.disconnect()
})
</script>

<template>
    <section
        id="projets"
        aria-labelledby="projets-titre"
    >
        <h2 id="projets-titre">
            <AnimatedTitle text="Projets" />
        </h2>

        <ul
            ref="projectsGrid"
            class="projects-grid"
        >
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

                <svg
                    class="project-card-border"
                    aria-hidden="true"
                    focusable="false"
                >
                    <rect
                        class="project-card-border-base"
                    />

                    <rect
                        class="project-card-border-flow project-card-border-cyan"
                    />

                    <rect
                        class="project-card-border-flow project-card-border-magenta"
                    />
                </svg>
            </li>
        </ul>
    </section>
</template>