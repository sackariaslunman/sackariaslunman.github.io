import type { Component } from 'svelte';
import TheHudsonRiverSchool, { meta as theHudsonRiverSchool } from './the-hudson-river-school.svelte';
import OldTechnicalBlog, { meta as oldTechnicalBlog } from './old-technical-blog.svelte';

export type PostMeta = {
    slug: string;
    title: string;
    category: string;
    date: string;
    excerpt: string;
};

export type Post = PostMeta & { component: Component };

// Newest first. Each post lives in its own .svelte file in this folder.
export const posts: Post[] = [
    { ...oldTechnicalBlog, component: OldTechnicalBlog },
    // { ...theHudsonRiverSchool, component: TheHudsonRiverSchool },
];

export const postAnchor = (post: PostMeta) => `#${post.slug}`;
