import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const root = new URL('../build/', import.meta.url);
/** @param {string} path */
const html = (path) => {
    const file = new URL(path, root);
    assert.ok(existsSync(file), `Expected prerendered page: ${path}`);
    return readFileSync(file, 'utf8');
};

test('home is prerendered with navigation, introduction and latest blog post link', () => {
    const home = html('index.html');
    const nav = home.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(nav, 'A primary navigation landmark is present');
    assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map((m) => m[1]), ['/', '/blog/', '/cv/']);
    assert.match(home, /Sackarias Lunman/);
    assert.match(home, /physical learning/i);
    assert.match(home, /Latest from the blog/);
    assert.match(home, /href="\/blog\/#the-hudson-river-school"/);
    assert.match(home, /Skip to content/);
    assert.match(home, /<main[^>]+id="main-content"/);
    assert.equal((home.match(/<h1\b/g) || []).length, 1);
});

test('blog is one continuous stream of posts with anchors and no per-post pages', () => {
    const blog = html('blog/index.html');
    assert.equal((blog.match(/<article\b/g) || []).length, 1);
    assert.match(blog, /id="the-hudson-river-school"/);
    assert.match(blog, /I have an announcement/);
    assert.doesNotMatch(blog, /Example article/);
    assert.ok(!existsSync(new URL('blog/the-hudson-river-school/index.html', root)), 'Per-post pages are not generated');
});

test('CV shows simple education only, without the calendar timeline or PDF links', () => {
    const cv = html('cv/index.html');
    for (const text of ['Education', 'PhD in Theoretical Biophysics', 'Complex Adaptive Systems', 'Chalmers', 'Jan 2027', 'Civilingenjörsexamen', 'Delft', 'BSc in Automation and Mechatronics']) {
        assert.ok(cv.includes(text), `CV includes ${text}`);
    }
    assert.doesNotMatch(cv, /cv-block|block-chart|Research Engineer/);
    assert.doesNotMatch(cv, /href="[^"]*\.pdf/i);
    assert.equal((cv.match(/<h1\b/g) || []).length, 1);
});

test('static output contains no old content or PDF and every local link resolves', () => {
    const files = readdirSync(root, { recursive: true }).map(String);
    assert.ok(!files.some((f) => /\.pdf$/i.test(f)), 'No old CV PDF is published');
    for (const name of ['about/index.html', 'minesweeper/index.html', 'flashcards/index.html', 'blog/articles/simple-dqn/index.html']) assert.ok(!existsSync(new URL(name, root)), `Old route absent: ${name}`);
    for (const name of ['index.html', 'blog/index.html', 'cv/index.html']) {
        const page = html(name);
        assert.doesNotMatch(page, /blog\.sackarias\.se|Cart-Pole|Deep Q-Learning|CV_2024/);
        assert.match(page, /<meta name="description"/);
        for (const match of page.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)) {
            const value = match[1];
            if (/^(?:https?:|data:|mailto:)/.test(value)) continue;
            const relative = value.startsWith('/') ? value.slice(1) : join(name, '..', value).replaceAll('\\', '/');
            const target = relative.endsWith('/') ? relative + 'index.html' : relative;
            assert.ok(existsSync(new URL(target, root)), `${name}: local target ${target} exists`);
        }
    }
    assert.ok(!existsSync(new URL('CNAME', root)), 'no custom domain CNAME in the build');
    assert.ok(existsSync(new URL('.nojekyll', root)));
});
