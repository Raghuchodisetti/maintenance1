export default function Maintenance() {
  return (
    <>
      <main>
        <section>
          <span className="pill"><span className="dot" />Scheduled maintenance in progress</span>
          <h1>We&apos;re making things <span className="grad">even better</span></h1>
          <p>Our website is temporarily offline while we carry out planned upgrades. We&apos;ll be back online shortly. Thank you for your patience.</p>
          <div className="progress" role="status" aria-label="Maintenance in progress">
            <div className="progress-label"><span>Working on it</span><span>Back soon</span></div>
            <div className="bar"><span /></div>
          </div>
        </section>

        <figure className="art" aria-hidden="true">
          {/* Teeth are dashed circle strokes; tooth pitch is equal on both gears so they mesh */}
          <svg viewBox="37 37 220 220">
            <g color="#6366f1" fill="none" stroke="currentColor">
              <g className="spin-cw">
                <circle cx="120" cy="120" r="66" strokeWidth="14" strokeDasharray="14.81 14.81" />
                <circle cx="120" cy="120" r="41" strokeWidth="38" />
              </g>
            </g>
            <g color="#38bdf8" fill="none" stroke="currentColor" transform="rotate(15 198 198)">
              <g className="spin-ccw">
                <circle cx="198" cy="198" r="42.43" strokeWidth="14" strokeDasharray="14.81 14.81" />
                <circle cx="198" cy="198" r="25.2" strokeWidth="22.4" />
              </g>
            </g>
          </svg>
        </figure>
      </main>

      {/* shortcut: year is fixed at build time, rebuild if the page stays up into a new year */}
      <footer>&copy; {new Date().getFullYear()} All rights reserved.</footer>
    </>
  );
}
