<template>
    <h1>Job ID: {{ id }}</h1>
    <div v-if="loading">Chargement...</div>
    <div v-else-if="error">Erreur : {{ error }}</div>
    <div v-else-if="job">
        <h2>{{ job.title }}</h2>
        <p>Salary: {{ job.salary }}</p>
    </div>
    <div v-else>Job introuvable</div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const job = ref(null)
const loading = ref(true)
const error = ref(null)

const id = computed(() => {
    return Number(route.params.id)
})

const getDetail = async() => {
  try {
        const { data } = await axios.get(`http://localhost:3000/jobs/${id.value}`)
        job.value = data
        error.value = null
    } catch (err) {
        error.value = err.response?.status === 404 ? 'Job not found' : 'Erreur serveur'
        console.error(err)
    } finally {
        loading.value = false
    }
}

onMounted(() => {
    getDetail()
})

</script>
