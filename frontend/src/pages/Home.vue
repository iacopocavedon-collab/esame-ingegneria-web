<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
  <div class="home-page">
    <section class="home-hero" aria-labelledby="home-title">
      <div class="home-hero__content">
        <p class="home-eyebrow">Gestione del safari</p>
        <h1 id="home-title">Benvenuto in UniSafari</h1>
        <p class="home-description">
          Tieni sotto controllo le attività quotidiane del parco: consulta i recinti,
          verifica i distributori e organizza gli eventi del safari.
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
        <p>Consulta gli animali ospitati e gestisci le informazioni e i programmi dei pasti di ogni recinto.</p>
      </article>
      <article class="home-feature">
        <span class="home-feature__number">02</span>
        <h2>Distributori</h2>
        <p>Controlla alimento, disponibilità e letture dei sensori; consulta la data dell’ultima manutenzione.</p>
      </article>
      <article class="home-feature">
        <span class="home-feature__number">03</span>
        <h2>Programmazione</h2>
        <p>Consulta il calendario e aggiungi o rimuovi eventi collegati a un recinto o a un distributore.</p>
      </article>
    </section>
  </div>
</template>