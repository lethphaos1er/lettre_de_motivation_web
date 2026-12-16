<script setup>
import {
    computed,
    ref,
    onMounted,
    onBeforeUnmount
} from 'vue'

import {
    currentTheme,
    toggleTheme
} from '@/scripts/Theme.js'

const isLit = computed(
    () => currentTheme.value === 'light'
)

const actionLabel = computed(
    () => isLit.value
        ? 'Activer le thème sombre'
        : 'Activer le thème clair'
)

const mobileLabel = computed(
    () => isLit.value
        ? 'Thème sombre'
        : 'Thème clair'
)

const tooltipDismissed = ref(false)

function resetTooltip() {
    tooltipDismissed.value = false
}

function dismissTooltip(event) {
    if (event.key === 'Escape') {
        tooltipDismissed.value = true
    }
}

onMounted(() => {
    document.addEventListener('keydown', dismissTooltip)
})

onBeforeUnmount(() => {
    document.removeEventListener('keydown', dismissTooltip)
})
</script>

<template>
    <button
        type="button"
        class="theme-lamp header-control"
        :class="{
            'is-lit': isLit,
            'tooltip-dismissed': tooltipDismissed
        }"
        :aria-pressed="isLit"
        aria-label="Éclairage du portfolio"
        aria-describedby="lamp-description"
        @click="toggleTheme"
        @pointerenter="resetTooltip"
        @focus="resetTooltip"
    >
        <!-- Bras articulé -->

        <svg
            class="lamp-arm"
            viewBox="0 0 90 28"
            aria-hidden="true"
            focusable="false"
        >
            <path d="M5 25 H20 L35 3 L75 12" />
            <circle cx="20" cy="25" r="3" />
            <circle cx="35" cy="3" r="3" />
        </svg>

        <!-- Abat-jour extensible -->

        <svg
            class="lamp-shade"
            viewBox="0 0 1000 28"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
        >
            <path
                class="lamp-shade-body"
                d="M55 8 H945 L998 26 H2 Z"
                vector-effect="non-scaling-stroke"
            />

            <path
                class="lamp-light"
                d="M2 26 H998"
                vector-effect="non-scaling-stroke"
            />
        </svg>

        <!-- Description mobile -->

        <span
            class="header-control-label lamp-label"
            aria-hidden="true"
        >
            {{ mobileLabel }}
        </span>

        <!-- Cordelette et poire -->

        <svg
            class="lamp-switch"
            viewBox="0 0 24 28"
            aria-hidden="true"
            focusable="false"
        >
            <path
                class="lamp-cord"
                :d="isLit ? 'M12 0 V15' : 'M12 0 V8'"
            />

            <g
                class="lamp-pull"
                :class="{ 'is-pulled': isLit }"
            >
                <rect
                    x="7"
                    y="8"
                    width="10"
                    height="12"
                    rx="5"
                />

                <circle
                    class="lamp-indicator"
                    cx="12"
                    cy="14"
                    r="3"
                />
            </g>
        </svg>

        <!-- Description accessible -->

        <span
            id="lamp-description"
            class="sr-only"
        >
            {{ actionLabel }}
        </span>

        <!-- Infobulle desktop -->

        <span
            class="header-tooltip lamp-tooltip"
            aria-hidden="true"
        >
            {{ actionLabel }}
        </span>
    </button>
</template>

<style scoped>
/* Bouton principal */

.theme-lamp {
    position: relative;

    display: block;

    width: 100%;
    height: var(--lamp-button-height);

    padding: 0;

    color: var(--dark-text-secondary);
    background: transparent;

    border: 0;

    cursor: pointer;
}

.theme-lamp svg {
    display: block;

    position: absolute;

    pointer-events: none;

    stroke-linecap: round;
    stroke-linejoin: round;
}

/* Bras articulé */

.lamp-arm {
    top: 0;
    left: var(--spacing-sm);

    width: 90px;
    height: var(--header-lamp-height);

    fill: none;
    stroke: currentColor;
    stroke-width: 2.5;
}

.lamp-arm circle {
    fill: var(--dark-surface);
}

/* Abat-jour */

.lamp-shade {
    inset: 0 0 auto;

    width: 100%;
    height: var(--header-lamp-height);
}

.lamp-shade-body {
    fill: var(--dark-surface-secondary);
    stroke: currentColor;
    stroke-width: var(--border-width);
}

/* Source lumineuse */

.lamp-light {
    fill: none;

    stroke: var(--dark-border);
    stroke-width: var(--border-width);

    transition: stroke var(--duration-normal) ease;
}

.is-lit .lamp-light {
    stroke: var(--light-background);
}

/* Tirette */

.lamp-switch {
    top: calc(var(--header-lamp-height) - 2px);
    right: var(--spacing-md);

    width: 24px;
    height: 28px;

    overflow: visible;
}

.lamp-cord {
    fill: none;

    stroke: currentColor;
    stroke-width: 2;
}

.lamp-pull {
    transition: transform var(--duration-fast) ease;
}

.lamp-pull.is-pulled {
    transform: translateY(7px);
}

.lamp-pull rect {
    fill: var(--dark-surface);

    stroke: currentColor;
    stroke-width: 2;
}

/* Indicateur rouge */

.lamp-indicator {
    fill: var(--lamp-indicator-color);

    animation:
        lamp-indicator-pulse
        var(--lamp-indicator-duration)
        ease-in-out
        infinite;
}

@keyframes lamp-indicator-pulse {
    0%,
    100% {
        opacity: 1;
    }

    50% {
        opacity: 0.1;
    }
}

/* Interaction */

.theme-lamp:hover {
    color: var(--dark-text);
}
</style>