<script lang="ts">
    import './global.css';
    import { page } from '$app/state';
    import type { Snippet } from 'svelte';
    import { posts } from '../lib/posts';
    import HeaderBanner from '../lib/components/HeaderBanner.svelte';
    import Hourglass from '../lib/components/Hourglass.svelte';

    let { children }: { children: Snippet } = $props();
    const navigation = [{ href: '/', label: 'Home' }, { href: '/blog/', label: 'Blog' }, { href: '/cv/', label: 'CV' }];
    const categories = [...new Set(posts.map((post) => post.category))];
</script>

<svelte:head>
    <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<a class="skip-link" href="#main-content">Skip to content</a>
<div class="site-shell">
    <header class="site-header">
        <HeaderBanner />
        <Hourglass />
        <a class="site-title" href="/" aria-label="Sackarias Lunman, home">Blogging Matters</a>
        <p class="site-tagline">The Blog of Sackarias Lunman</p>
    </header>
    <nav class="main-nav" aria-label="Main navigation">
        {#each navigation as item}
            <a href={item.href} aria-current={(item.href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(item.href)) ? 'page' : undefined}>{item.label}</a>
        {/each}
    </nav>
    <div class="content-grid">
        <main id="main-content" tabindex="-1">
            {@render children()}
        </main>
        <aside class="sidebar" aria-label="Sidebar">
            <section class="widget">
                <h2 class="widget-title">About</h2>
                <p>My personal ramblings.</p>
            </section>
            <section class="widget">
                <h2 class="widget-title">Categories</h2>
                <ul class="widget-list">
                    {#each categories as category}
                        <li>{category}</li>
                    {/each}
                </ul>
            </section>
            <section class="widget">
                <h2 class="widget-title">Elsewhere</h2>
                <ul class="widget-list">
                    <li><a href="https://github.com/sackariaslunman">GitHub <span aria-hidden="true">↗</span></a></li>
                    <li><a href="https://www.linkedin.com/in/sackariaslunman/">LinkedIn <span aria-hidden="true">↗</span></a></li>
                </ul>
            </section>
        </aside>
    </div>
    <footer class="site-footer">
        <p>© 2026 Sackarias Lunman</p>
    </footer>
</div>
