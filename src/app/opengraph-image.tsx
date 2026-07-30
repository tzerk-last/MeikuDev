import { ImageResponse } from 'next/og';
import { person } from '@/data/resume';

export const alt = `${person.name} — ${person.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * Generated at build time from the same data the page renders, so the social
 * card can never drift from the site.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0b0c0e',
          padding: '72px 80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              color: '#6e737d',
              fontSize: 22,
              letterSpacing: 4,
              textTransform: 'uppercase',
            }}
          >
            {person.role}
          </div>
          <div style={{ color: '#f2f3f5', fontSize: 84, fontWeight: 700, marginTop: 18 }}>
            {person.name}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ color: '#f2f3f5', fontSize: 40, lineHeight: 1.25 }}>
            {person.statement}
          </div>
          <div style={{ color: '#6e737d', fontSize: 22, marginTop: 26 }}>
            {`${person.location} · ${person.timezone}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
