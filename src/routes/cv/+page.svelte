<svelte:head>
    <title>CV</title>
    <meta name="description" content="Curriculum vitae." />
</svelte:head>

<header class="page-title">
    <h1>Curriculum Vitae</h1>
</header>

<section aria-labelledby="education-title">
    <div class="section-label"><h2 id="education-title">Education</h2></div>
    <ol class="education-list">
        <li>
            <p class="dates">Jan 2027–Jan 2031</p>
            <div>
                <h3>PhD in Theoretical Biophysics</h3>
                <p class="place">Technical University of Munich</p>
                <p class="note">Technically a Dr. rer. nat.</p>
            </div>
        </li>
        <li>
            <p class="dates">Sep 2020–Jun 2026</p>
            <div>
                <h3>Civilingenjörsexamen (MSc in Engineering)</h3>
                <p class="place">Chalmers University of Technology</p>
            </div>
        </li>
        <li>
            <p class="dates">Sep 2024–Jun 2026</p>
            <div>
                <h3>MSc in Complex Adaptive Systems</h3>
                <p class="place">Chalmers University of Technology</p>
                <p class="note">Thesis: <em>A Lattice Gas Cellular Automaton with Tomographic Dynamics</em>, University of Gothenburg, Sep 2025–Jun 2026</p>
            </div>
        </li>
        <li>
            <p class="dates">Aug 2023–Jan 2024</p>
            <div>
                <h3>Erasmus+ exchange</h3>
                <p class="place">Delft University of Technology</p>
            </div>
        </li>
        <li>
            <p class="dates">Sep 2020–Jun 2023</p>
            <div>
                <h3>BSc in Automation and Mechatronics</h3>
                <p class="place">Chalmers University of Technology</p>
                <p class="note">Thesis: Pneumatic soft robotic glove for hand rehabilitation, Jan–Jun 2023</p>
            </div>
        </li>
    </ol>
</section>

<style>
    .education-list { list-style: none; margin: 0; padding: 0; }
    .education-list li { display: grid; grid-template-columns: 190px minmax(0, 1fr); gap: 24px; padding: 18px 0; border-bottom: 1px dotted var(--rule); }
    .education-list li:last-child { border-bottom: none; }
    .dates { font: 13px/1.6 var(--sans); color: var(--muted); }
    h3 { font-size: 18px; }
    .place { font: 14px/1.6 var(--sans); color: var(--accent); margin-top: 2px; }
    .note { font: 13px/1.6 var(--sans); color: var(--muted); margin-top: 6px; }
    @media (max-width: 600px) { .education-list li { grid-template-columns: 1fr; gap: 6px; } }
</style>
