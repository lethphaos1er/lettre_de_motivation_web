<script setup>
import { ref } from 'vue'
import AnimatedTitle from '@/components/AnimatedTitle.vue'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xqeeeoqp'

const name = ref('')
const email = ref('')
const message = ref('')

/* Anti-spam */

const hp = ref('')
const startedAt = Date.now()

/* Interface */

const status = ref('idle')
const feedback = ref('')

function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

async function submitContact() {
    if (status.value === 'sending') return

    feedback.value = ''

    /* Anti-spam */

    const elapsed = Date.now() - startedAt

    if (hp.value.trim() !== '' || elapsed < 2500) {
        status.value = 'error'
        feedback.value = "Échec de l'envoi."
        return
    }

    /* Validation */

    if (
        !name.value.trim()
        || !message.value.trim()
        || !isValidEmail(email.value)
    ) {
        status.value = 'error'
        feedback.value = 'Merci de remplir correctement tous les champs.'
        return
    }

    status.value = 'sending'

    try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
            method: 'POST',

            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                name: name.value.trim(),
                email: email.value.trim(),
                message: message.value.trim()
            })
        })

        if (!res.ok) {
            status.value = 'error'
            feedback.value = "Échec de l'envoi. Réessaie ou contacte-moi par téléphone."
            return
        }

        status.value = 'success'
        feedback.value = 'Envoi réussi. Merci, je reviens vers vous rapidement.'

        name.value = ''
        email.value = ''
        message.value = ''
        hp.value = ''
    } catch {
        status.value = 'error'
        feedback.value = "Échec de l'envoi. Vérifie ta connexion et réessaie."
    }
}
</script>

<template>
    <section aria-labelledby="contact-title">
        <h1 id="contact-title">
            <AnimatedTitle text="Contact" />
        </h1>

        <form
            class="contact-form"
            novalidate
            @submit.prevent="submitContact"
        >
            <!-- Honeypot -->

            <div class="hp" aria-hidden="true">
                <label for="company">Company</label>

                <input
                    id="company"
                    v-model="hp"
                    type="text"
                    autocomplete="off"
                    tabindex="-1"
                />
            </div>

            <!-- Nom -->

            <div class="form-group">
                <label for="name">Nom</label>

                <input
                    id="name"
                    v-model="name"
                    type="text"
                    autocomplete="name"
                    required
                />
            </div>

            <!-- Email -->

            <div class="form-group">
                <label for="email">Email</label>

                <input
                    id="email"
                    v-model="email"
                    type="email"
                    autocomplete="email"
                    required
                />
            </div>

            <!-- Message -->

            <div class="form-group">
                <label for="message">Message</label>

                <textarea
                    id="message"
                    v-model="message"
                    rows="6"
                    required
                ></textarea>
            </div>

            <!-- Actions -->

            <div class="form-actions">
                <button
                    class="btn-submit"
                    type="submit"
                    :disabled="status === 'sending'"
                >
                    <span v-if="status !== 'sending'">
                        Envoyer
                    </span>

                    <span v-else>
                        Envoi...
                    </span>
                </button>

                <p
                    class="form-feedback"
                    :class="
                        feedback
                            ? (
                                status === 'success'
                                    ? 'form-ok'
                                    : 'form-err'
                            )
                            : ''
                    "
                    role="status"
                >
                    {{ feedback }}
                </p>
            </div>
        </form>
    </section>
</template>