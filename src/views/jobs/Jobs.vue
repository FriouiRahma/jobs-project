<template>
    <h1>Jobs Page</h1>
    <div v-if="loading">loading ...</div>
    <template v-else-if="jobs.length">
    <div v-for="job in jobs" :key="job.id" class="job">
            <router-link :to="{ name: 'job-details', params:{ id: job.id }}"><h2>{{ job.title }}</h2></router-link>
    </div>
    </template>
    <div v-else>
        <p>No jobs available.</p>
    </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const jobs = ref([])
const loading = ref(true)

onMounted(async() => {
    try {
        const  { data }  = await axios.get('http://localhost:3000/jobs')
        jobs.value = data
    } catch (error) {
        console.error(error)
    } finally {
        loading.value = false
    }
})
 </script>
<style scoped>
.job h2 {
    background: #f4f4f4;
    padding: 20px;
    border-radius: 10px;
    margin: 10px auto;
    max-width: 600px;
    cursor: pointer;
    color: #444;
}
.job h2:hover {
    background: #ddd;
}
.job a {
    text-decoration: none;
}
</style>