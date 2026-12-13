import { createRouter, createWebHistory } from 'vue-router'

import AppMain from '@/components/AppMain.vue'
import Contact from '@/components/main/Contact.vue'
import Lettre from '@/components/main/Lettre.vue'

import { currentMotion } from '@/scripts/Motion.js'

export default createRouter({
    history: createWebHistory(),

    routes: [
        { path: '/', component: AppMain },
        { path: '/contact', component: Contact },
        { path: '/lettre', component: Lettre }
    ],

    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) return savedPosition

        const behavior = currentMotion.value === 'on'
            ? 'smooth'
            : 'instant'

        if (to.hash) {
            const target = document.getElementById(
                to.hash.slice(1)
            )

            if (target) {
                const offset = parseFloat(
                    getComputedStyle(target).scrollMarginTop
                ) || 0

                return {
                    el: target,
                    top: offset,
                    behavior
                }
            }
        }

        return {
            top: 0,
            behavior
        }
    }
})