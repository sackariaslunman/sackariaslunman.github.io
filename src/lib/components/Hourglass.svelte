<script lang="ts">
    import { bannerClock, skipPicture } from '../banner-clock.svelte';

    // A pixel-art hourglass drawn from scratch in a Windows 98 style (grey frame, black outline,
    // white glass, yellow sand). Built on a 16 x 24 grid, so each pixel stays crisp when scaled up.
    const W = 16;
    const H = 24;
    const BLACK = '#000000';
    const GRAY = '#c0c0c0';
    const DARK = '#808080';
    const GLASS = '#ffffff';
    const SAND = '#ffff00';

    type Cell = { x: number; y: number; fill: string };
    const frame: Cell[] = [];
    const glass: Cell[] = [];
    const upperSand: Cell[] = [];
    const lowerSand: Cell[] = [];

    for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
            // Grey caps at the top and bottom, with a black edge line.
            if (y === 0 || y === H - 1) {
                if (x >= 1 && x <= W - 2) frame.push({ x, y, fill: BLACK });
                continue;
            }
            if (y === 1 || y === H - 2) {
                if (x >= 1 && x <= W - 2) frame.push({ x, y, fill: DARK });
                continue;
            }
            // Glass bulbs: width grows away from the neck at rows 11 and 12.
            if (y >= 2 && y <= H - 3) {
                const distance = y < 12 ? 11 - y : y - 12;
                const half = 1 + Math.round(distance * 0.5);
                const left = 7 - half;
                const right = 8 + half;
                if (x === left || x === right) {
                    frame.push({ x, y, fill: BLACK });
                } else if (x > left && x < right) {
                    glass.push({ x, y, fill: GLASS });
                    if (y <= 10) upperSand.push({ x, y, fill: SAND });
                    else if (y >= 13) lowerSand.push({ x, y, fill: SAND });
                }
            }
        }
    }
</script>

<button type="button" class="hourglass" style:transform={`rotate(${bannerClock.shifts * 180}deg)`} onclick={skipPicture} title="Next picture" aria-label="Next picture">
    {#key bannerClock.shifts}
        <svg viewBox={`0 0 ${W} ${H}`} width="32" height="48" shape-rendering="crispEdges">
            {#each glass as cell}<rect x={cell.x} y={cell.y} width="1" height="1" fill={cell.fill} />{/each}
            <g class="sand-upper" class:fill={bannerClock.shifts % 2 === 1}>
                {#each upperSand as cell}<rect x={cell.x} y={cell.y} width="1" height="1" fill={cell.fill} />{/each}
            </g>
            <g class="sand-lower" class:drain={bannerClock.shifts % 2 === 1}>
                {#each lowerSand as cell}<rect x={cell.x} y={cell.y} width="1" height="1" fill={cell.fill} />{/each}
            </g>
            {#each frame as cell}<rect x={cell.x} y={cell.y} width="1" height="1" fill={cell.fill} />{/each}
        </svg>
    {/key}
</button>

<style>
    .hourglass { position: absolute; right: 12px; bottom: 10px; z-index: 2; width: 32px; height: 48px; padding: 0; border: 0; background: none; cursor: pointer; transition: transform 1.2s ease-in-out; }
    .hourglass:focus-visible { outline: 1px dotted #ffffff; outline-offset: 3px; }
    .hourglass svg { display: block; width: 100%; height: 100%; }
    /* Sand drains in short, stepped jumps, like pixel art. */
    .sand-upper, .sand-lower { transform-box: fill-box; transform-origin: 50% 100%; animation: drain 60s steps(12, end) forwards; }
    .sand-upper.fill { animation-name: fill; }
    .sand-lower { animation-name: fill; }
    .sand-lower.drain { animation-name: drain; transform-origin: 50% 0%; }
    @keyframes drain { from { transform: scaleY(1); } to { transform: scaleY(0); } }
    @keyframes fill { from { transform: scaleY(0); } to { transform: scaleY(1); } }
    @media (prefers-reduced-motion: reduce) { .hourglass { transition: none; } .sand-upper, .sand-lower { animation: none; } }
</style>
