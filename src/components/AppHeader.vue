<script setup>
import {
    ref,
    onMounted,
    onBeforeUnmount,
    watch
} from 'vue'

import { useRoute } from 'vue-router'
import { menu } from '@/scripts/Menu.js'

import ThemeLamp from '@/components/header/ThemeLamp.vue'
import MotionStickman from '@/components/header/MotionStickman.vue'
import AnimatedTitle from '@/components/AnimatedTitle.vue'

const route = useRoute()

const isOpen = ref(false)
const headerRef = ref(null)
const toggleRef = ref(null)

function toggleMenu() {
    isOpen.value = !isOpen.value
}

function closeMenu() {
    isOpen.value = false
}

function isSectionActive(anchor) {
    return route.path === '/'
        && route.hash === `#${anchor}`
}

function onClickOutside(event) {
    if (!isOpen.value) return

    if (!headerRef.value?.contains(event.target)) {
        closeMenu()
    }
}

function onKeyDown(event) {
    if (!isOpen.value) return

    if (event.key === 'Escape') {
        closeMenu()
        toggleRef.value?.focus()
    }
}

watch(() => route.fullPath, closeMenu)

onMounted(() => {
    document.addEventListener('click', onClickOutside)
    document.addEventListener('keydown', onKeyDown)
})

onBeforeUnmount(() => {
    document.removeEventListener('click', onClickOutside)
    document.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
    <header
        ref="headerRef"
        class="site-header"
    >
        <div class="site-header-inner">

            <!-- Identité principale -->

            <div class="header-identity">

                <!-- Hamburger mobile -->

                <button
                    ref="toggleRef"
                    class="nav-toggle"
                    type="button"
                    :aria-expanded="isOpen"
                    aria-controls="primary-nav"
                    @click="toggleMenu"
                >
                    <span class="sr-only">
                        {{
                            isOpen
                                ? 'Fermer le menu'
                                : 'Ouvrir le menu'
                        }}
                    </span>

                    <span
                        class="burger"
                        aria-hidden="true"
                    ></span>
                </button>

                <!-- Nom et pictogrammes -->

                <router-link
                    to="/"
                    class="logo-title"
                    @click="closeMenu"
                >
                    <span class="logo-text">
                        <AnimatedTitle text="Cédric" />
                        {{ ' ' }}
                        <AnimatedTitle text="Catoul" />
                    </span>

                    <span
                        class="loader-header"
                        aria-hidden="true"
                    >
                        <span class="loader-pixel"></span>
                        <span class="loader-pixel"></span>
                        <span class="loader-pixel"></span>
                    </span>
                </router-link>

                <!-- Contrôle des animations -->

                <div class="header-actions">
                    <MotionStickman />
                </div>
            </div>

            <!-- Lampe -->

            <div class="header-lighting">
                <ThemeLamp />
            </div>

            <!-- Navigation desktop -->

            <nav
                class="main-nav main-nav--desktop"
                aria-label="Navigation principale"
            >
                <ul class="nav-list">

                    <li
                        v-for="item in menu"
                        :key="item.anchor"
                    >
                        <router-link
                            :to="{
                                path: '/',
                                hash: `#${item.anchor}`
                            }"
                            custom
                            v-slot="{ href, navigate }"
                        >
                            <a
                                :href="href"
                                :class="{
                                    'is-active':
                                        isSectionActive(item.anchor)
                                }"
                                :aria-current="
                                    isSectionActive(item.anchor)
                                        ? 'location'
                                        : undefined
                                "
                                @click="navigate"
                            >
                                {{ item.name }}
                            </a>
                        </router-link>
                    </li>

                    <li>
                        <router-link to="/lettre">
                            Lettre de motivation
                        </router-link>
                    </li>

                    <li>
                        <router-link to="/contact">
                            Contact
                        </router-link>
                    </li>

                </ul>
            </nav>
        </div>

        <!-- Navigation mobile -->

        <Transition name="nav-slide">
            <nav
                v-show="isOpen"
                id="primary-nav"
                class="main-nav main-nav--mobile"
                aria-label="Menu mobile"
            >
                <ul class="nav-list nav-list--mobile">

                    <li
                        v-for="item in menu"
                        :key="item.anchor"
                    >
                        <router-link
                            :to="{
                                path: '/',
                                hash: `#${item.anchor}`
                            }"
                            custom
                            v-slot="{ href, navigate }"
                        >
                            <a
                                :href="href"
                                :class="{
                                    'is-active':
                                        isSectionActive(item.anchor)
                                }"
                                :aria-current="
                                    isSectionActive(item.anchor)
                                        ? 'location'
                                        : undefined
                                "
                                @click="navigate($event); closeMenu()"
                            >
                                {{ item.name }}
                            </a>
                        </router-link>
                    </li>

                    <li>
                        <router-link
                            to="/lettre"
                            @click="closeMenu"
                        >
                            Lettre de motivation
                        </router-link>
                    </li>

                    <li>
                        <router-link
                            to="/contact"
                            @click="closeMenu"
                        >
                            Contact
                        </router-link>
                    </li>

                </ul>
            </nav>
        </Transition>
    </header>
</template>