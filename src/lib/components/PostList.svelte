<script lang="ts">
    import { posts } from '../posts';
</script>

<div class="stream">
    {#each posts as post (post.slug)}
        {@const Body = post.component}
        <article class="post" id={post.slug}>
            <p class="dateline">{post.date}</p>
            <h2 class="post-title">{post.title}</h2>
            <div class="post-body">
                <Body />
            </div>
            <p class="post-footer">Posted in {post.category}</p>
        </article>
    {/each}
</div>

<style>
    .stream { font: 13px/1.6 Verdana, Arial, sans-serif; }
    .post { padding-bottom: 20px; margin-bottom: 20px; border-bottom: 1px solid var(--rule); scroll-margin-top: 16px; }
    .post:last-child { border-bottom: none; }
    .dateline { font: italic 12px/1.4 Verdana, Arial, sans-serif; color: var(--muted); margin-bottom: 2px; }
    .post-title { font-size: 20px; margin-bottom: 8px; }
    .post-body :global(p + p) { margin-top: 10px; }
    .post-body :global(p) { font: 13px/1.6 Verdana, Arial, sans-serif; }
    .post-footer { margin-top: 12px; font: 11px/1.5 Verdana, Arial, sans-serif; color: var(--muted); }
</style>
