<script setup>
import { computed } from 'vue'

const props = defineProps({
    text: {
        type: String,
        required: true
    }
})

/* Tracés SVG - Sens horaire */

const glyphs = {
    P: {
        width: 70,
        paths: [
            'M7 92 V8 H36 C76 8 76 58 36 58 H25 V92 Z',
            'M25 25 H36 C54 25 54 41 36 41 H25 Z'
        ]
    },

    C: {
        width: 74,
        paths: [
            `M69 19
             L57 32
             C52 26 46 23 39 23
             C28 23 23 33 23 50
             C23 67 28 77 39 77
             C46 77 52 74 57 68
             L69 81
             C61 90 51 94 39 94
             C17 94 5 76 5 50
             C5 24 17 6 39 6
             C51 6 61 10 69 19
             Z`
        ]
    },

    D: {
        width: 76,
        paths: [
            `M7 8
             H34
             C60 8 71 24 71 50
             C71 76 60 92 34 92
             H7
             Z`,

            `M25 25
             H34
             C47 25 53 33 53 50
             C53 67 47 75 34 75
             H25
             Z`
        ]
    },

    L: {
        width: 60,
        paths: [
            'M7 8 H25 V75 H55 V92 H7 Z'
        ]
    },

    I: {
        width: 34,
        paths: [
            'M8 8 H26 V92 H8 Z'
        ]
    },

    S: {
        width: 74,
        paths: [
            `M66 18
             L56 30
             C51 25 44 21 35 21
             C28 21 24 24 24 29
             C24 33 26 36 33 38
             L44 42
             C60 47 69 55 69 69
             C69 84 57 94 37 94
             C24 94 12 90 3 82
             L13 69
             C19 75 27 80 37 80
             C46 80 51 77 51 72
             C51 68 48 65 42 63
             L31 59
             C15 54 6 47 6 33
             C6 17 17 6 35 6
             C48 6 58 10 66 18
             Z`
        ]
    }
}

/* Sélection de la première lettre */

const firstLetter = computed(
    () => props.text.charAt(0).toUpperCase()
)

const remainingText = computed(
    () => props.text.slice(1)
)

const glyph = computed(
    () => glyphs[firstLetter.value]
)

/* Transitions chromatiques */

const transitionSteps = 8

const colorLayers = Array.from(
    { length: transitionSteps },
    (_, index) => {
        const level = (index + 1) / transitionSteps

        return {
            level,
            mix: `${level * 100}%`
        }
    }
)
</script>

<template>
    <span
        v-if="glyph"
        class="animated-title"
    >
        <!-- Texte accessible -->

        <span class="sr-only">
            {{ text }}
        </span>

        <!-- Présentation graphique -->

        <span
            class="animated-title__visual"
            aria-hidden="true"
        >
            <svg
                class="animated-title__letter"
                :viewBox="`0 0 ${glyph.width} 100`"
                :width="glyph.width"
                height="100"
                focusable="false"
            >
                <g
                    v-for="(path, index) in glyph.paths"
                    :key="index"
                >
                    <!-- Contour magenta permanent -->

                    <path
                        class="animated-title__base"
                        :d="path"
                        pathLength="100"
                    />

                    <!-- Circulation cyan et transitions -->

                    <path
                        v-for="layer in colorLayers"
                        :key="layer.level"
                        class="animated-title__flow"
                        :d="path"
                        :style="{
                            '--layer-level': layer.level,
                            '--layer-mix': layer.mix
                        }"
                        pathLength="100"
                    />
                </g>
            </svg><span>{{ remainingText }}</span>
        </span>
    </span>

    <!-- Lettre sans tracé SVG disponible -->

    <span v-else>
        {{ text }}
    </span>
</template>