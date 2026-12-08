<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
  <main class="home-page">
    <section class="home-hero" aria-labelledby="home-title">
      <div class="home-hero__content">
        <p class="home-eyebrow">Gestione del safari</p>
        <h1 id="home-title">Benvenuto in UniSafari</h1>
        <p class="home-description">
          Un unico posto per organizzare recinti, distributori automatici
          e attività quotidiane del parco.
        </p>
        <RouterLink class="home-cta" to="/login">
          Accedi al gestionale
        </RouterLink>
      </div>
    </section>

    <section class="home-overview" aria-label="Funzioni del gestionale">
      <article class="home-feature">
        <span class="home-feature__number">01</span>
        <h2>Recinti</h2>
        <p>Consulta gli animali ospitati e accedi alle informazioni di ogni recinto.</p>
      </article>
      <article class="home-feature">
        <span class="home-feature__number">02</span>
        <h2>Distributori</h2>
        <p>Controlla disponibilità, prodotti e stato dei distributori del safari.</p>
      </article>
      <article class="home-feature">
        <span class="home-feature__number">03</span>
        <h2>Programmazione</h2>
        <p>Organizza eventi e distribuzioni con una vista calendario semplice e ordinata.</p>
      </article>
    </section>
  </main>
</template>