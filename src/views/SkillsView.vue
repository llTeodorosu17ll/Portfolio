<script setup>
import SectionHeader from '../components/SectionHeader.vue'
import { capabilities, skills } from '../data/projects'
</script>

<template>
  <section class="page-hero">
    <div class="wrap narrow">
      <p class="eyebrow">What I can do</p>
      <h1>Practical skills for developer teams</h1>
      <p>This page explains my skills by work direction, not only by technology names.</p>
    </div>
  </section>

  <section class="content-section">
    <div class="wrap capability-list">
      <article v-for="item in capabilities" :key="item.title" class="wide-card">
        <div>
          <h2>{{ item.title }}</h2>
          <p>{{ item.description }}</p>
        </div>
        <div class="pill-list">
          <span v-for="point in item.points" :key="point">{{ point }}</span>
        </div>
      </article>
    </div>
  </section>

  <section class="content-section alt">
    <div class="wrap">
      <SectionHeader title="Technical stack" text="Technologies I used in projects or am currently learning through practice." />
      <div class="skills-grid">
        <article v-for="group in skills" :key="group.group" class="skill-card">
          <h3>{{ group.group }}</h3>
          <div class="pill-list">
            <span v-for="skill in group.items" :key="skill">{{ skill }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
