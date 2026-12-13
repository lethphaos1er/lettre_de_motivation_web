import { ref, readonly } from 'vue'

const STORAGE_KEY = 'portfolio-motion'

const systemPreference = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
)

function isValidMotion(value) {
    return value === 'on' || value === 'off'
}

function getSavedMotion() {
    try {
        const savedMotion = localStorage.getItem(STORAGE_KEY)

        return isValidMotion(savedMotion)
            ? savedMotion
            : null
    } catch {
        return null
    }
}

function getSystemMotion() {
    return systemPreference.matches ? 'off' : 'on'
}

const manualMotion = ref(getSavedMotion())

const motion = ref(
    manualMotion.value ?? getSystemMotion()
)

function applyMotion(value) {
    motion.value = value

    if (manualMotion.value === null) {
        delete document.documentElement.dataset.motion
    } else {
        document.documentElement.dataset.motion = value
    }
}

function setMotion(value) {
    if (!isValidMotion(value)) return

    manualMotion.value = value

    applyMotion(value)

    try {
        localStorage.setItem(STORAGE_KEY, value)
    } catch {
        // La préférence reste active pour la session.
    }
}

function toggleMotion() {
    setMotion(
        motion.value === 'on' ? 'off' : 'on'
    )
}

function resetMotion() {
    manualMotion.value = null

    try {
        localStorage.removeItem(STORAGE_KEY)
    } catch {
        // Retour aux préférences système pour la session.
    }

    applyMotion(getSystemMotion())
}

systemPreference.addEventListener('change', () => {
    if (manualMotion.value === null) {
        applyMotion(getSystemMotion())
    }
})

applyMotion(motion.value)

export {
    setMotion,
    toggleMotion,
    resetMotion
}

export const currentMotion = readonly(motion)