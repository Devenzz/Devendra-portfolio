import { ImageResponse } from 'next/og';

export const alt = 'Devendra Gangurde – Business Analyst, AI & Process Automation';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80,
          background: 'radial-gradient(circle at 15% 20%, rgba(45,212,191,0.35), transparent 45%), radial-gradient(circle at 85% 80%, rgba(167,139,250,0.35), transparent 45%), #05070a',
          color: 'white', fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 28, color: '#5eead4', letterSpacing: 6, textTransform: 'uppercase' }}>Business Analyst · AI Automation</div>
        <div style={{ fontSize: 110, fontWeight: 800, marginTop: 20, lineHeight: 1 }}>Devendra</div>
        <div style={{ fontSize: 110, fontWeight: 800, color: '#a78bfa', lineHeight: 1.05 }}>Gangurde.</div>
        <div style={{ fontSize: 32, marginTop: 36, color: 'rgba(255,255,255,0.7)' }}>Python · SQL · Power BI · Generative AI · Process Automation</div>
      </div>
    ),
    size,
  );
}
