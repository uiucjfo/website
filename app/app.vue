<template>
  <UApp :toaster="null">
    <a class="skip" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main" tabindex="-1">
      <NuxtPage />
    </main>
    <SiteFooter />
  </UApp>
</template>

<style>
main { outline: none; }
.skip {
  position: fixed;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 60;
  padding: 0.8rem 1.2rem;
  background: var(--color-lit);
  color: var(--color-stage);
  font-weight: 600;
  transform: translateY(-200%);
}
.skip:focus { transform: none; }
</style>
