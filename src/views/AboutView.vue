<script setup>
import SectionHeader from '../components/SectionHeader.vue'
import { intro, facts } from '../data/projects'
</script>

<template>
  <section class="page-hero">
    <div class="wrap narrow">
      <p class="eyebrow">About</p>
      <h1>My background</h1>
      <p>{{ intro.lead }}</p>
    </div>
  </section>

  <section class="content-section">
    <div class="wrap two-column">
      <SectionHeader
        title="A developer profile built through practical projects"
        text="I want this page to explain my real path clearly: university software work, Unity/C# practical experience, web/backend projects and new learning toward vision-related technical roles."
      />
      <div class="text-block large-text biography-box">
        <p v-for="paragraph in intro.story" :key="paragraph">{{ paragraph }}</p>
      </div>
    </div>
  </section>

  <section class="content-section alt">
    <div class="wrap">
      <SectionHeader title="Quick facts" text="Basic information for recruiters and technical teams." />
      <div class="facts-grid">
        <article v-for="fact in facts" :key="fact.label" class="fact-card">
          <span>{{ fact.label }}</span>
          <strong>{{ fact.value }}</strong>
        </article>
      </div>
    </div>
  </section>

  <section class="content-section">
    <div class="wrap two-column">
      <SectionHeader
        title="What I am looking for"
        text="A role where I can keep learning and still be useful from the beginning."
      />
      <div class="text-block">
        <p>
          I am interested in practical technical work: real software, real users, real bugs, clear feedback and visible progress. This can be software development, web/backend, QA/technical support, Unity-related tasks or vision-engineering preparation.
        </p>
        <p>
          Unity experience is part of my background and I want to keep it visible. It taught me useful developer habits: testing, iteration, debugging, working with visual systems and thinking about how users interact with a product.
        </p>
        <p>
          My current goal is to become a stronger developer who understands both code and the practical context where the software is used.
        </p>
      </div>
    </div>
  </section>
</template>
