<script setup>
import SectionHeader from '../components/SectionHeader.vue'
import { timeline } from '../data/projects'
</script>

<template>
  <section class="page-hero">
    <div class="wrap narrow">
      <p class="eyebrow">Experience</p>
      <h1>Education and practical work</h1>
      <p>A short timeline showing where my current developer experience comes from.</p>
    </div>
  </section>

  <section class="content-section">
    <div class="wrap">
      <SectionHeader title="Timeline" text="University studies, practical Unity work and current learning direction." />
      <div class="timeline">
        <article v-for="item in timeline" :key="item.title" class="timeline-item">
          <span class="timeline-time">{{ item.time }}</span>
          <h2>{{ item.title }}</h2>
          <p class="project-context">{{ item.place }}</p>
          <p>{{ item.text }}</p>
          <div class="pill-list">
            <span v-for="tag in item.tags" :key="tag">{{ tag }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
