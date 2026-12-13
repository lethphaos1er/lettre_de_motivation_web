<script setup>
import { computed } from 'vue'
import {
    currentMotion,
    toggleMotion
} from '@/scripts/Motion.js'

const isMoving = computed(
    () => currentMotion.value === 'on'
)
</script>

<template>
    <button
        type="button"
        class="motion-stickman"
        :aria-pressed="isMoving"
        aria-label="Animations du portfolio"
        @click="toggleMotion"
    >
        <!-- Marche de profil -->

        <svg
            v-if="isMoving"
            viewBox="90 0 120 175"
            aria-hidden="true"
            focusable="false"
        >
            <svg
                width="300"
                height="175"
                viewBox="0 0 300 175"
            >
                <g transform="translate(150 0)">

                    <!-- Bras arrière -->

                    <path
                        class="
                            stickman-arm
                            stickman-rear
                            stickman-reverse
                        "
                        d="M0 55 L0 74 L0 88"
                    />

                    <!-- Jambe arrière -->

                    <path
                        class="
                            stickman-leg
                            stickman-rear
                        "
                        d="M0 96 L0 120 L-4 144 L7 144"
                    />

                    <!-- Tête -->

                    <circle
                        cx="0"
                        cy="33"
                        r="15"
                    />

                    <!-- Tronc -->

                    <path d="M0 48 V96" />

                    <!-- Bras avant -->

                    <path
                        class="stickman-arm"
                        d="M0 55 L0 74 L0 88"
                    />

                    <!-- Jambe avant -->

                    <path
                        class="
                            stickman-leg
                            stickman-reverse
                        "
                        d="M0 96 L0 120 L-4 144 L7 144"
                    />

                </g>
            </svg>
        </svg>

        <!-- Posture de face -->

        <svg
            v-else
            viewBox="20 0 120 175"
            aria-hidden="true"
            focusable="false"
        >
            <!-- Tête -->

            <circle
                cx="80"
                cy="33"
                r="15"
            />

            <!-- Tronc -->

            <path d="M80 48 V96" />

            <!-- Bras -->

            <path
                d="M80 55 L60 69 L80 91 L100 69 Z"
            />

            <!-- Jambes et pieds -->

            <path
                d="M80 96 L55 140 H43
                   M80 96 L105 140 H117"
            />
        </svg>
    </button>
</template>

<style scoped>
.motion-stickman {
    display: flex;
    align-items: center;
    justify-content: center;

    flex-shrink: 0;

    width: var(--header-control-size);
    height: var(--header-control-size);

    padding: 0;

    color: var(--stickman-color);

    background: transparent;
    border: 0;
    border-radius: var(--border-radius-md);
}

.motion-stickman > svg {
    display: block;

    width: 100%;
    height: 100%;

    fill: none;
    stroke: currentColor;
    stroke-width: var(--stickman-stroke-width);

    stroke-linecap: round;
    stroke-linejoin: round;

    pointer-events: none;
}

.stickman-rear {
    stroke: var(--stickman-rear-color);
}
</style>