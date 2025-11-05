function Stat({ label, value }) {
  return (
    <div style={{ display: 'grid', gap: 6 }}>
      <div style={{ color: '#64748b', fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.6 }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 700 }}>{value}</div>
    </div>
  );
}

export default function Home() {
  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          width: 40, height: 40, borderRadius: 10, background: '#0ea5e9', color: 'white', fontWeight: 800
        }}>A</span>
        <h1 style={{ fontSize: 28, lineHeight: 1.2, margin: 0 }}>Agentic Starter</h1>
      </div>

      <p style={{ margin: 0, color: '#0b1220', lineHeight: 1.6 }}>
        Deployed on Vercel. This minimal app ships with a health API route and a clean
        landing page. Customize freely.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 16 }}>
        <Stat label="Framework" value="Next.js 14" />
        <Stat label="Runtime" value="Node.js" />
        <Stat label="API" value="/api/health" />
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <a href="/api/health" style={{
          background: '#0ea5e9', color: 'white', padding: '10px 14px', borderRadius: 10,
          textDecoration: 'none', fontWeight: 600
        }}>Health Check</a>
        <a href="https://nextjs.org/docs" target="_blank" rel="noreferrer" style={{
          background: '#f1f5f9', color: '#0b1220', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10,
          textDecoration: 'none', fontWeight: 600
        }}>Next.js Docs</a>
      </div>

      <div style={{ color: '#64748b', fontSize: 12 }}>
        Tip: Edit <code>app/page.js</code> and redeploy.
      </div>
    </div>
  );
}
