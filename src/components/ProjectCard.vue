<script setup>
defineProps({
  project: { type: Object, required: true },
  compact: { type: Boolean, default: false }
})
</script>

<template>
  <article class="project-card" :class="{ 'has-link': project.link }">
    <div class="card-meta">
      <span>{{ project.category }}</span>
      <span>{{ project.year }}</span>
    </div>

    <div class="project-title-row">
      <h3>{{ project.title }}</h3>
      <span class="link-badge" :class="project.link ? 'link-badge-live' : 'link-badge-muted'">
        {{ project.link ? (project.linkStatus || 'Has link') : (project.linkStatus || 'No public link') }}
      </span>
    </div>

    <p class="project-context">{{ project.context }}</p>
    <p>{{ compact ? project.short : project.description }}</p>

    <ul v-if="!compact" class="clean-list">
      <li v-for="item in project.contribution" :key="item">{{ item }}</li>
    </ul>

    <div class="pill-list">
      <span v-for="tech in project.tech" :key="tech">{{ tech }}</span>
    </div>

    <div class="project-link-row">
      <a v-if="project.link" class="text-link" :href="project.link" target="_blank" rel="noopener">
        {{ project.linkLabel || 'Open project' }} ↗
      </a>
      <span v-else class="muted-link">{{ project.linkNote || 'No public link yet' }}</span>
    </div>
  </article>
</template>
