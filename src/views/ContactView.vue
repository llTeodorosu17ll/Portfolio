<script setup>
import { profile } from '../data/projects'
</script>

<template>
  <section class="page-hero">
    <div class="wrap narrow">
      <p class="eyebrow">Contact</p>
      <h1>Contact information</h1>
      <p>Full contact page for recruiters and teams. Footer stays short, this page keeps everything in one place.</p>
    </div>
  </section>

  <section class="content-section">
    <div class="wrap contact-grid detailed-contact">
      <article class="contact-card contact-main-card">
        <p class="eyebrow">Candidate</p>
        <h2>{{ profile.name }}</h2>
        <p>{{ profile.subtitle }}</p>
        <div class="contact-facts">
          <span><strong>Location:</strong> {{ profile.location }}</span>
          <span><strong>Education:</strong> {{ profile.education }}</span>
          <span><strong>Languages:</strong> {{ profile.languages }}</span>
          <span><strong>Availability:</strong> {{ profile.availability }}</span>
        </div>
      </article>

      <article class="contact-card links-card">
        <p class="eyebrow">Direct links</p>
        <a :href="`mailto:${profile.email}`">Email: {{ profile.email }}</a>
        <a :href="`tel:${profile.phone.replaceAll(' ', '')}`">Phone: {{ profile.phone }}</a>
        <a :href="profile.linkedin" target="_blank" rel="noopener">LinkedIn ↗</a>
        <a :href="profile.github" target="_blank" rel="noopener">GitHub ↗</a>
        <a :href="profile.itch" target="_blank" rel="noopener">itch.io ↗</a>
      </article>
    </div>
  </section>

  <section class="content-section alt">
    <div class="wrap two-column">
      <div>
        <p class="eyebrow">Good fit for</p>
        <h2>Practical developer work</h2>
      </div>
      <div class="text-block">
        <p>I am open to software development, web/backend, QA/technical support, Unity-related tasks, junior developer roles and Vision Engineering preparation roles.</p>
        <p>I am especially interested in work where I can combine programming, debugging, testing, clear communication and continuous learning.</p>
      </div>
    </div>
  </section>
</template>
