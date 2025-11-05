export const metadata = {
  title: 'Agentic Starter',
  description: 'Deployed to Vercel',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0ea5e9 0%, #22c55e 100%)',
          color: '#0b1220'
        }}>
          <div style={{
            width: '100%',
            maxWidth: 880,
            background: 'white',
            borderRadius: 16,
            boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
            padding: 32,
            margin: 16
          }}>
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
