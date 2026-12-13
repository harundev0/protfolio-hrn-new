<script lang="ts">
  import { onMount } from 'svelte';
  import Icon from '#lib/components/Icon.svelte';
  import { getI18n } from '#lib/i18n/index.ts';
  import { site } from '#lib/site.ts';

  const i18n = getI18n();
  let t = $derived(i18n.t.present);

  // Slides are the portfolio deck pages (static/deck), rendered light and dark from Project-pribadi/portfolio-pdf
  const COUNT = 6;
  const slides = Array.from({ length: COUNT }, (_, i) => `/deck/slide-${i + 1}`);
  const file = (ext: string, dark: boolean) => `/deck/Harun-Bahrudin-Portfolio${dark ? '-Dark' : ''}.${ext}`;

  let index = $state(0);
  let presenting = $state(false);
  let copied = $state(false);
  let stage: HTMLElement;

  const clamp = (n: number) => Math.min(COUNT - 1, Math.max(0, n));

  function go(n: number) {
    index = clamp(n);
    // the slide number lives in the hash, so a reload or shared link opens the same slide
    history.replaceState(history.state, '', `${location.pathname}${location.search}#${index + 1}`);
  }

  async function startPresenting() {
    presenting = true;
    try {
      await stage.requestFullscreen?.();
    } catch {
      // no Fullscreen API (iOS Safari): the fixed overlay still covers the page
    }
  }

  function stopPresenting() {
    presenting = false;
    if (document.fullscreenElement) document.exitFullscreen();
  }

  async function share() {
    const url = `${location.origin}/present${location.search}#${index + 1}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${site.name} — ${t.title}`, url });
        return;
      } catch (e) {
        if ((e as DOMException).name === 'AbortError') return;
      }
    }
    await navigator.clipboard.writeText(url);
    copied = true;
    setTimeout(() => (copied = false), 2000);
  }

  function onKey(e: KeyboardEvent) {
    if (e.ctrlKey || e.metaKey || e.altKey) return; // leave browser shortcuts (Ctrl+F, Alt+←) alone
    if (e.target instanceof HTMLElement && e.target.closest('input, textarea, select')) return;
    // Space/Enter on a focused button or link already fire its click; handling them here too would act twice
    if ((e.key === ' ' || e.key === 'Enter') && e.target instanceof HTMLElement && e.target.closest('button, a')) return;
    // arrows, space and PageUp/PageDown cover keyboards and presentation clickers
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) go(index + 1);
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) go(index - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(COUNT - 1);
    else if (e.key === 'f' || e.key === 'F') presenting ? stopPresenting() : startPresenting();
    else if (e.key === 'Escape' && presenting) stopPresenting();
    else return;
    e.preventDefault();
  }

  // Tap or click: left third goes back, the rest goes forward
  function onStageClick(e: MouseEvent) {
    if (e.detail === 0) return go(index + 1); // keyboard-activated click has no pointer position
    const r = stage.getBoundingClientRect();
    go(e.clientX - r.left < r.width / 3 ? index - 1 : index + 1);
  }

  let touchX = 0;
  const onTouchStart = (e: TouchEvent) => (touchX = e.touches[0].clientX);
  function onTouchEnd(e: TouchEvent) {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  }

  onMount(() => {
    const fromHash = () => {
      const n = parseInt(location.hash.slice(1), 10);
      if (n >= 1 && n <= COUNT) index = n - 1;
    };
    fromHash();
    const onFs = () => { if (!document.fullscreenElement) presenting = false; };
    document.addEventListener('fullscreenchange', onFs);
    window.addEventListener('hashchange', fromHash);
    return () => {
      document.removeEventListener('fullscreenchange', onFs);
      window.removeEventListener('hashchange', fromHash);
    };
  });
</script>

<svelte:window onkeydown={onKey} />

<section class="w-full max-w-[1400px] mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col gap-4">
  <header class="flex flex-wrap items-end justify-between gap-3">
    <div>
      <p class="font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-black/55 dark:text-white/55">{t.eyebrow}</p>
      <h1 class="text-2xl sm:text-3xl font-semibold text-black dark:text-white">{t.title}</h1>
    </div>
    <div class="flex flex-wrap items-stretch border border-black/10 dark:border-white/10 font-mono text-[11px] font-bold tracking-[0.12em] uppercase">
      <button onclick={startPresenting} class="flex items-center gap-1.5 px-3 py-2 bg-black text-white dark:bg-white dark:text-black hover:opacity-85 transition-opacity cursor-pointer">
        <Icon name="Play" class="w-3.5 h-3.5" />{t.start}
      </button>
      <!-- downloads match the theme on screen -->
      <a href={file('pptx', false)} download class="flex items-center gap-1.5 px-3 py-2 border-l border-black/10 dark:border-white/10 text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors dark:hidden">
        <Icon name="DownloadSimple" class="w-3.5 h-3.5" />PPTX
      </a>
      <a href={file('pptx', true)} download class="hidden dark:flex items-center gap-1.5 px-3 py-2 border-l border-black/10 dark:border-white/10 text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
        <Icon name="DownloadSimple" class="w-3.5 h-3.5" />PPTX
      </a>
      <!-- downloads match the theme on screen -->
      <a href={file('pdf', false)} download class="flex items-center gap-1.5 px-3 py-2 border-l border-black/10 dark:border-white/10 text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors dark:hidden">
        <Icon name="DownloadSimple" class="w-3.5 h-3.5" />PDF
      </a>
      <a href={file('pdf', true)} download class="hidden dark:flex items-center gap-1.5 px-3 py-2 border-l border-black/10 dark:border-white/10 text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
        <Icon name="DownloadSimple" class="w-3.5 h-3.5" />PDF
      </a>
      <button onclick={share} class="flex items-center gap-1.5 px-3 py-2 border-l border-black/10 dark:border-white/10 text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer" aria-live="polite">
        <Icon name="ShareNetwork" class="w-3.5 h-3.5" />{copied ? t.copied : t.share}
      </button>
    </div>
  </header>

  <!-- Stage: inline on the page, or a black full-screen overlay while presenting -->
  <div
    bind:this={stage}
    class={presenting
      ? 'fixed inset-0 z-[70] bg-black flex items-center justify-center select-none'
      : 'relative w-full max-w-[calc((100dvh-14rem)*1.415)] mx-auto aspect-[2339/1653] border border-black/10 dark:border-white/10 bg-paper dark:bg-ink select-none'}
    role="region"
    aria-roledescription="carousel"
    aria-label={t.title}
  >
    <button class="absolute inset-0 w-full h-full cursor-pointer" onclick={onStageClick} ontouchstart={onTouchStart} ontouchend={onTouchEnd} aria-label={t.next}>
      {#each slides as src, i}
        <!-- light and dark render of the same slide; the hidden one is display:none, so lazy loading skips it -->
        <div data-slide class="absolute inset-0 transition-opacity duration-200 {i === index ? 'opacity-100' : 'opacity-0'}" aria-hidden={i !== index}>
          <img src="{src}.webp" alt="{t.slide} {i + 1} / {COUNT}" width="1920" height="1357" loading={i === 0 ? 'eager' : 'lazy'} decoding="async" class="w-full h-full object-contain dark:hidden" />
          <img src="{src}-dark.webp" alt="{t.slide} {i + 1} / {COUNT}" width="1920" height="1357" loading={i === 0 ? 'eager' : 'lazy'} decoding="async" class="w-full h-full object-contain hidden dark:block" />
        </div>
      {/each}
    </button>

    {#if presenting}
      <div class="absolute bottom-3 right-3 flex items-center gap-2 font-mono text-[11px] text-white/60">
        <span>{index + 1} / {COUNT}</span>
        <button onclick={stopPresenting} class="px-2 py-1 border border-white/20 hover:text-white cursor-pointer">{t.exit}</button>
      </div>
    {/if}
  </div>
  <!-- Hydration waits for first paint (hooks.server.ts), so show the #n slide from a shared link before it, not slide 1 first.
       Inline scripts are hashed into the CSP by hooks.server.ts. -->
  {@html `<script>(function(){var n=parseInt(location.hash.slice(1),10);if(!(n>1&&n<=${COUNT}))return;var im=document.currentScript.previousElementSibling.querySelectorAll('[data-slide]');im[0].classList.replace('opacity-100','opacity-0');im[n-1].classList.replace('opacity-0','opacity-100')})()</` + `script>`}

  <div class="flex items-center justify-between gap-3 font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-black/55 dark:text-white/55">
    <button onclick={() => go(index - 1)} disabled={index === 0} class="flex items-center gap-1.5 px-3 py-2 border border-black/10 dark:border-white/10 hover:text-black dark:hover:text-white disabled:opacity-40 cursor-pointer disabled:cursor-default">
      <Icon name="ArrowLeft" class="w-3.5 h-3.5" />{t.prev}
    </button>
    <span aria-live="polite">{index + 1} / {COUNT}</span>
    <button onclick={() => go(index + 1)} disabled={index === COUNT - 1} class="flex items-center gap-1.5 px-3 py-2 border border-black/10 dark:border-white/10 hover:text-black dark:hover:text-white disabled:opacity-40 cursor-pointer disabled:cursor-default">
      {t.next}<Icon name="ArrowRight" class="w-3.5 h-3.5" />
    </button>
  </div>

  <p class="font-mono text-[11px] text-black/45 dark:text-white/45">{t.hint}</p>
</section>
