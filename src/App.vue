<script setup>
import { ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { profile } from './data/projects'

const menuOpen = ref(false)
const closeMenu = () => { menuOpen.value = false }
</script>

<template>
  <a href="#main" class="skip-link">Skip to content</a>

  <header class="site-header">
    <nav class="nav wrap" aria-label="Main navigation">
      <RouterLink to="/" class="brand" @click="closeMenu">
        <span class="brand-mark">FV</span>
        <span>Fedir Vernyhorov</span>
      </RouterLink>

      <div class="nav-links" :class="{ open: menuOpen }">
        <RouterLink to="/about" @click="closeMenu">About</RouterLink>
        <RouterLink to="/skills" @click="closeMenu">What I can do</RouterLink>
        <RouterLink to="/projects" @click="closeMenu">Projects</RouterLink>
        <RouterLink to="/experience" @click="closeMenu">Experience</RouterLink>
        <RouterLink to="/contact" @click="closeMenu">Contact</RouterLink>
      </div>

      <button class="menu-button" type="button" @click="menuOpen = !menuOpen" :aria-expanded="menuOpen" aria-label="Open navigation">
        <span></span><span></span><span></span>
      </button>
    </nav>
  </header>

  <main id="main">
    <RouterView />
  </main>

  <footer class="site-footer">
    <div class="wrap footer-inner">
      <div>
        <strong>{{ profile.name }}</strong>
        <span>{{ profile.location }}</span>
      </div>
      <div class="footer-short-links">
        <a :href="`mailto:${profile.email}`">Email</a>
        <a :href="profile.linkedin" target="_blank" rel="noopener">LinkedIn</a>
        <a :href="profile.github" target="_blank" rel="noopener">GitHub</a>
        <RouterLink to="/contact">Full contact</RouterLink>
      </div>
    </div>
  </footer>
</template>
