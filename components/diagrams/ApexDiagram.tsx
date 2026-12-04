/*
 * Apex Download Manager case-study visual: how the Rust engine moves one
 * file. Each connection claims a byte range and writes straight into a single
 * preallocated file, so a resumed download continues at the exact byte
 * instead of starting again. Only draw what the engine does: parallel ranges,
 * one file on disk, the resume point and the SHA-256 check.
 * Built in HTML rather than SVG so labels keep real text sizes on narrow
 * screens instead of shrinking with the frame.
 */

const LINE = "rgba(255,255,255,0.12)";
const ACCENT_LINE = "rgba(200,160,90,0.4)";
const BOX_BG = "rgba(255,255,255,0.02)";

// Eight connections mid-download: four ranges done, the fifth in flight, the
// rest still queued. The partial segment is where a resume picks up again.
const SEGMENTS = [100, 100, 100, 100, 46, 0, 0, 0];
const RESUME_COLUMN = 5;

const Wire = () => (
  <div
    style={{
      width: "1px",
      height: "12px",
      margin: "0 auto",
      background: ACCENT_LINE,
    }}
  />
);

const Caption = ({ label, value }: { label: string; value: string }) => (
  <div style={{ fontSize: "0.75rem", lineHeight: 1.4, minWidth: 0 }}>
    <span
      style={{
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "var(--muted)",
      }}
    >
      {label}
    </span>{" "}
    <span style={{ color: "var(--white)" }}>{value}</span>
  </div>
);

const ApexDiagram = () => (
  <div
    role="img"
    aria-label="How the Apex download engine works: a remote file is requested over up to 32 parallel connections, each claiming its own byte range. Every range is written into one preallocated file on disk, so a resumed download continues at the exact byte, checked with ETag and If-Range. The finished file is verified with SHA-256."
    style={{ width: "100%", padding: "clamp(0.5rem, 3vw, 1.6rem)" }}
  >
    <div aria-hidden="true">
      {/* Source */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <div
          style={{
            minWidth: "min(100%, 13rem)",
            border: `1px solid ${ACCENT_LINE}`,
            background: "rgba(200,160,90,0.08)",
            borderRadius: "4px",
            padding: "0.45rem 0.6rem",
            textAlign: "center",
            lineHeight: 1.3,
          }}
        >
          <div style={{ fontSize: "0.82rem", color: "var(--accent)" }}>
            Remote file
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
            HTTP range requests
          </div>
        </div>
      </div>

      <Wire />

      {/* Parallel connections. They wrap rather than shrink, so the numbers
          stay legible on the narrowest phones. */}
      <div
        style={{
          fontSize: "0.75rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "var(--muted)",
          textAlign: "center",
          marginBottom: "0.5rem",
        }}
      >
        Connections, up to 32
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "0.3rem",
        }}
      >
        {SEGMENTS.map((fill, i) => (
          <div
            key={i}
            style={{
              border: `1px solid ${fill > 0 ? ACCENT_LINE : LINE}`,
              background: fill > 0 ? "rgba(200,160,90,0.06)" : BOX_BG,
              borderRadius: "3px",
              padding: "0.2rem 0.5rem",
              fontSize: "0.75rem",
              color: fill > 0 ? "var(--white)" : "var(--muted)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {i + 1}
          </div>
        ))}
      </div>

      <Wire />

      {/* One file on disk, with each connection's range written in place */}
      <div
        style={{
          border: `1px solid ${LINE}`,
          background: BOX_BG,
          borderRadius: "4px",
          padding: "0.6rem clamp(0.5rem, 2vw, 0.9rem) 0.5rem",
        }}
      >
        <div
          style={{
            fontSize: "0.75rem",
            color: "var(--white)",
            textAlign: "center",
            marginBottom: "0.45rem",
          }}
        >
          One preallocated file on disk
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${SEGMENTS.length}, minmax(0, 1fr))`,
            gap: "2px",
          }}
        >
          {SEGMENTS.map((fill, i) => (
            <div
              key={i}
              style={{
                height: "14px",
                border: `1px solid ${LINE}`,
                borderRadius: "2px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${fill}%`,
                  height: "100%",
                  background: "rgba(200,160,90,0.55)",
                }}
              />
            </div>
          ))}
        </div>

        {/* Marker under the range that is still in flight */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${SEGMENTS.length}, minmax(0, 1fr))`,
            gap: "2px",
          }}
        >
          <div
            style={{
              gridColumn: RESUME_COLUMN,
              textAlign: "center",
              fontSize: "0.75rem",
              lineHeight: 1,
              color: "var(--accent)",
            }}
          >
            &#9650;
          </div>
        </div>
        <div
          style={{
            fontSize: "0.75rem",
            color: "var(--muted)",
            textAlign: "center",
            marginTop: "0.2rem",
          }}
        >
          Resume continues at this byte
        </div>
      </div>

      {/* What guarantees the two hard parts */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "0.4rem 1rem",
          marginTop: "0.7rem",
        }}
      >
        <Caption label="Resume" value="ETag and If-Range" />
        <Caption label="Verify" value="SHA-256" />
      </div>
    </div>
  </div>
);

export default ApexDiagram;
