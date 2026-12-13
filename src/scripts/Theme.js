import { ref, readonly } from 'vue'

const STORAGE_KEY = 'portfolio-theme'

const systemPreference = window.matchMedia(
    '(prefers-color-scheme: dark)'
)

function isValidTheme(value) {
    return value === 'dark' || value === 'light'
}

function getSavedTheme() {
    try {
        const savedTheme = localStorage.getItem(STORAGE_KEY)

        return isValidTheme(savedTheme) ? savedTheme : null
    } catch {
        return null
    }
}

function getSystemTheme() {
    return systemPreference.matches ? 'dark' : 'light'
}

const manualTheme = ref(getSavedTheme())

const theme = ref(
    manualTheme.value ?? getSystemTheme()
)

function applyTheme(value) {
    theme.value = value

    document.documentElement.dataset.theme = value
}

function setTheme(value) {
    if (!isValidTheme(value)) return

    manualTheme.value = value

    applyTheme(value)

    try {
        localStorage.setItem(STORAGE_KEY, value)
    } catch {
        // Le thème reste utilisable sans stockage local.
    }
}

function toggleTheme() {
    setTheme(
        theme.value === 'dark' ? 'light' : 'dark'
    )
}

function resetTheme() {
    manualTheme.value = null

    try {
        localStorage.removeItem(STORAGE_KEY)
    } catch {
        // Retour aux préférences système pour la session.
    }

    applyTheme(getSystemTheme())
}

systemPreference.addEventListener('change', () => {
    if (manualTheme.value === null) {
        applyTheme(getSystemTheme())
    }
})

applyTheme(theme.value)

export {
    setTheme,
    toggleTheme,
    resetTheme
}

export const currentTheme = readonly(theme)