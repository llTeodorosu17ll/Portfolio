<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import SectionHeader from '../components/SectionHeader.vue'
import ProjectCard from '../components/ProjectCard.vue'
import { profile, intro, homeHighlights, capabilities, projects } from '../data/projects.js'

const featuredProjects = computed(() => projects.filter(project => project.featured).slice(0, 4))
</script>

<template>
  <section class="hero-section">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="small-line">{{ profile.location }} · Applied Informatics · Developer Portfolio</p>
        <h1>Developer with Unity/C# experience, web projects and a growing vision-engineering direction.</h1>
        <p class="hero-text">
          {{ intro.lead }} This portfolio shows my practical developer path: what I have built, what I understand, and what I am learning next.
        </p>
        <div class="hero-actions">
          <RouterLink class="btn primary" to="/projects">View projects</RouterLink>
          <RouterLink class="btn secondary" to="/skills">What I can do</RouterLink>
          <RouterLink class="btn ghost" to="/contact">Contact info</RouterLink>
        </div>
      </div>

      <aside class="bio-card">
        <div>
          <p class="eyebrow">Profile</p>
          <h2>{{ profile.name }}</h2>
          <p>{{ profile.subtitle }}</p>
        </div>
        <div class="bio-mini-list">
          <span>{{ profile.education }}</span>
          <span>{{ profile.languages }}</span>
          <span>{{ profile.availability }}</span>
        </div>
        <div class="bio-links">
          <a :href="profile.linkedin" target="_blank" rel="noopener">LinkedIn</a>
          <a :href="profile.github" target="_blank" rel="noopener">GitHub</a>
          <a :href="profile.itch" target="_blank" rel="noopener">itch.io</a>
        </div>
      </aside>
    </div>
  </section>

  <section class="stats-section">
    <div class="wrap stats-grid">
      <article v-for="item in homeHighlights" :key="item.value" class="stat-card">
        <strong>{{ item.value }}</strong>
        <span>{{ item.label }}</span>
      </article>
    </div>
  </section>

  <section class="content-section">
    <div class="wrap two-column">
      <SectionHeader
        eyebrow="Short biography"
        title="A practical developer profile, not just a list of technologies."
        text="The portfolio is written like a short professional story: where I started, what I have built, and what direction I am developing next."
      />
      <div class="text-block biography-box">
        <p v-for="paragraph in intro.story" :key="paragraph">{{ paragraph }}</p>
      </div>
    </div>
  </section>

  <section class="content-section alt">
    <div class="wrap">
      <SectionHeader
        eyebrow="Overview"
        title="What I can help with"
        text="The same background can be useful in different teams: software, web, QA, technical support, Unity and vision-related development."
      />
      <div class="capability-grid">
        <article v-for="item in capabilities.slice(0, 4)" :key="item.title" class="capability-card">
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
          <div class="pill-list">
            <span v-for="point in item.points.slice(0, 4)" :key="point">{{ point }}</span>
          </div>
        </article>
      </div>
      <div class="center-action">
        <RouterLink class="btn secondary" to="/skills">Open full skill overview</RouterLink>
      </div>
    </div>
  </section>

  <section class="content-section">
    <div class="wrap">
      <div class="section-row">
        <SectionHeader
          eyebrow="Selected projects"
          title="Projects that explain my experience"
          text="Backend/API, Vue front-end, OpenCV learning direction and Unity interactive work. Cards show clearly whether a public link exists."
        />
        <RouterLink class="btn secondary" to="/projects">All projects</RouterLink>
      </div>
      <div class="projects-grid">
        <ProjectCard v-for="project in featuredProjects" :key="project.id" :project="project" compact />
      </div>
    </div>
  </section>

  <section class="content-section cta-section">
    <div class="wrap cta-card">
      <div>
        <p class="eyebrow">Next step</p>
        <h2>Open to practical developer roles in Nitra or remote.</h2>
        <p>Especially interested in software, web/backend, QA/technical support, Unity-related tasks and Vision Engineering preparation.</p>
      </div>
      <RouterLink class="btn primary" to="/contact">Open full contact page</RouterLink>
    </div>
  </section>
</template>
