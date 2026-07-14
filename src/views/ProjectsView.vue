<script setup>
import { computed, ref } from 'vue'
import ProjectCard from '../components/ProjectCard.vue'
import { projects } from '../data/projects.js'

const search = ref('')
const activeCategory = ref('All')

const categories = computed(() => ['All', ...new Set(projects.map(project => project.category))])
const linkedCount = computed(() => projects.filter(project => project.link).length)

function shortCategory(category) {
  const names = {
    'All': 'All',
    'Backend / API': 'Backend',
    'Web / Front-end': 'Web',
    'Vision / Learning': 'Vision',
    'Interactive / Unity': 'Unity',
    'Interactive / Game Jam': 'Game Jam',
    'Interactive / Mobile': 'Mobile',
    'Technical Study': 'Study',
    'Prototype / Python': 'Python'
  }

  return names[category] || category
}

const filteredProjects = computed(() => {
  const q = search.value.trim().toLowerCase()
  return projects.filter((project) => {
    const categoryMatch = activeCategory.value === 'All' || project.category === activeCategory.value
    const text = [project.title, project.category, project.context, project.description, project.linkStatus, ...project.tech].join(' ').toLowerCase()
    return categoryMatch && (!q || text.includes(q))
  })
})
</script>

<template>
  <section class="page-hero">
    <div class="wrap narrow">
      <p class="eyebrow">Projects</p>
      <h1>Project archive</h1>
      <p>Projects from university, personal learning and practical work. Each card shows whether the project has a public link, is still in progress, or is available only on request.</p>
    </div>
  </section>

  <section class="content-section">
    <div class="wrap">
      <div class="project-summary-strip">
        <span>{{ projects.length }} projects</span>
        <span>{{ linkedCount }} with public links</span>
        <span>{{ projects.length - linkedCount }} without public links / on request</span>
      </div>

      <div class="filters">
        <input v-model="search" type="search" placeholder="Search: Vue, REST API, OpenCV, Unity, Python..." />
        <div class="category-row">
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            :class="{ active: activeCategory === category }"
            @click="activeCategory = category"
          >
            {{ shortCategory(category) }}
          </button>
        </div>
      </div>

      <p class="results-count">Showing {{ filteredProjects.length }} of {{ projects.length }} projects</p>

      <div class="projects-list">
        <ProjectCard v-for="project in filteredProjects" :key="project.id" :project="project" />
      </div>
    </div>
  </section>
</template>
