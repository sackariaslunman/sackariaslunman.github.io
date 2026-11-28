<script lang="ts">
    import PostList from '../../lib/components/PostList.svelte';
    import { posts } from '../../lib/posts';
</script>

<svelte:head>
    <title>Blog</title>
    <meta name="description" content="Short notes, explanations, and open questions. A personal blog by Sackarias Lunman." />
</svelte:head>

<header class="page-title">
    <h1>Blog</h1>
</header>
<p class="intro-line">Not AI generated, I promise.</p>
<section aria-label="All posts">
    <PostList />
</section>

<style>
    .intro-line { margin-bottom: 20px; font: 13px/1.6 Verdana, Arial, sans-serif; color: var(--muted); }
</style>
