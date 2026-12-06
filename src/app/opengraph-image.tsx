import { ImageResponse } from 'next/og'
import { siteConfig } from '@/lib/site'

export const alt = 'Joel Musonda — Machine Learning Developer & AI Researcher'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#1e2229',
          color: '#f5f5f5',
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 4, color: '#9ca3af' }}>
          {new URL(siteConfig.url).host}
        </div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 700,
            marginTop: 24,
            lineHeight: 1.05,
          }}
        >
          Joel Musonda
        </div>
        <div style={{ fontSize: 40, color: '#d1d5db', marginTop: 16 }}>
          Machine Learning Developer & AI Researcher
        </div>
        <div style={{ fontSize: 26, color: '#9ca3af', marginTop: 36 }}>
          Deep learning · Neural networks · Computer vision · Software
        </div>
      </div>
    ),
    { ...size }
  )
}
