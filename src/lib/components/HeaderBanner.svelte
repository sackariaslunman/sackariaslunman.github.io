<script lang="ts">
    import { onMount } from 'svelte';
    import { bannerClock, registerSkip } from '../banner-clock.svelte';

    // Every image in static/images/banner is included at build time.
    // Add or remove files there and rebuild (or restart the dev server) to update the rotation.
    const modules = import.meta.glob('../../../static/images/banner/*.{jpg,jpeg,png,webp,avif}', {
        eager: true,
        query: '?url',
        import: 'default'
    }) as Record<string, string>;
    const images = Object.values(modules);

    const intervalMs = 60_000;
    const overlay = 'linear-gradient(rgba(20, 24, 20, 0.45), rgba(20, 24, 20, 0.45))';

    // Two stacked layers: the active one is visible, the other one is loaded with the next picture and then faded in.
    let urls = $state<[string, string]>([images[0] ?? '', images[0] ?? '']);
    let active = $state<0 | 1>(0);

    const pick = (exclude?: string) => {
        const choices = images.filter((image) => image !== exclude);
        return choices[Math.floor(Math.random() * choices.length)] ?? images[0];
    };

    onMount(() => {
        if (images.length === 0) return;
        const first = pick();
        urls = [first, first];

        if (images.length < 2) return;
        const shift = () => {
            const next = pick(urls[active]);
            const idle = active === 0 ? 1 : 0;
            new Image().src = next;
            urls = idle === 0 ? [next, urls[1]] : [urls[0], next];
            active = idle;
            bannerClock.shifts += 1;
        };
        let timer = setInterval(shift, intervalMs);
        // Clicking the hourglass changes the picture now and restarts the minute.
        registerSkip(() => {
            shift();
            clearInterval(timer);
            timer = setInterval(shift, intervalMs);
        });
        return () => {
            clearInterval(timer);
            registerSkip(null);
        };
    });
</script>

<div class="banner" aria-hidden="true">
    {#each [0, 1] as layer}
        <div class="banner-layer" class:is-active={active === layer} style:background-image={`${overlay}, url("${urls[layer]}")`}></div>
    {/each}
</div>

<style>
    .banner { position: absolute; inset: 0; z-index: 0; overflow: hidden; }
    .banner-layer { position: absolute; inset: 0; background-size: cover; background-position: center 45%; background-repeat: no-repeat; opacity: 0; transition: opacity 2s ease-in-out; }
    .banner-layer.is-active { opacity: 1; }
    @media (prefers-reduced-motion: reduce) { .banner-layer { transition: none; } }
</style>
