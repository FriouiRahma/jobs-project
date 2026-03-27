<template>
  <nav>
    <router-link :to="{name: 'home'}">Home</router-link>
    <router-link :to="{name: 'about'}">About Page</router-link>
    <router-link :to="{name: 'jobs'}">Jobs Page</router-link>
  </nav>
  <button @click="redirect()">Redirect</button>
  <button @click="goBack()">Go back</button>
  <button @click="goForward()">Go forward</button>
  <router-view/>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const redirect = () => {
   router.push({name: 'about'})
}
const goBack = () => {
  router.go(-1)
}
const goForward = () => {
  router.go(1)
}
</script>


<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

nav {
  padding: 30px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
  text-decoration: none;
  background: #eee;
  padding: 10px;
  border-radius: 10px;
  margin: 0 10px 0 ;
}

nav a.router-link-exact-active {
  color: white;
  background: crimson;
}
button {
  margin: 10px;
  padding: 10px 20px;
  border: none;
  background: #2c3e50;
  color: white;
  border-radius: 5px;
  cursor: pointer;
}
</style>
