<script lang="ts">
    import { posts, postAnchor } from '../lib/posts';
    const latest = posts[0];
</script>

<svelte:head>
    <title>Sackarias Lunman</title>
    <meta name="description" content="A personal notebook on physical learning, living systems, and the physics of adaptation. Research interests, writing, and education." />
</svelte:head>

<section class="intro" aria-labelledby="intro-title">
    <figure class="portrait">
        <img src="/images/headshot.jpg" alt="Portrait of Sackarias Lunman" width="440" height="550" fetchpriority="high" />
    </figure>
    <div class="intro-copy">
        <p class="eyebrow">Hello</p>
        <h1 id="intro-title">I’m Sackarias.</h1>
        <p class="lead">I’m an incoming PhD student in Theoretical Biophysics at TU Munich.</p>
        <p>My interests are in statistical physics and physical learning mechanisms.</p>
        <p>On this website, I share projects that I’m working on and ideas I’m thinking about.</p>
    </div>
</section>

<section class="latest" aria-labelledby="latest-title">
    <div class="section-label"><h2 id="latest-title">Latest from the blog</h2><a class="inline-link" href="/blog/">All posts <span aria-hidden="true">→</span></a></div>
    <article class="post-entry">
        <div class="meta"><span>{latest.category}</span><span>{latest.date}</span></div>
        <h2><a href={`/blog/${postAnchor(latest)}`}>{latest.title}</a></h2>
        <p>{latest.excerpt}</p>
        <a class="inline-link" href={`/blog/${postAnchor(latest)}`}>Read on the blog <span aria-hidden="true">→</span></a>
    </article>
</section>

<style>
    .intro { display: grid; grid-template-columns: 240px minmax(0, 1fr); gap: 36px; align-items: start; margin-bottom: 44px; }
    .portrait { border: 1px solid var(--rule); padding: 6px; background: var(--paper); }
    .portrait img { display: block; width: 100%; height: auto; }
    .intro-copy .eyebrow { margin-bottom: 10px; }
    h1 { font-size: 44px; margin-bottom: 14px; }
    .lead { font: 22px/1.4 var(--title); color: var(--accent); margin-bottom: 16px; }
    .intro-copy > p:not(.eyebrow):not(.lead) { margin-bottom: 14px; max-width: 540px; }
    .latest { border-top: 1px solid var(--rule); padding-top: 30px; }
    @media (max-width: 700px) { .intro { grid-template-columns: 1fr; gap: 24px; } .portrait { width: 200px; } h1 { font-size: 36px; } }
</style>
