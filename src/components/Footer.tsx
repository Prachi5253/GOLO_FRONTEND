import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: '#F5B849', color: '#fff', marginTop: 60 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px 32px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 40 }}>
        <div>
            
        <div>
        
        <Link href="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          textDecoration: 'none'
        }}>
          <div style={{
               width: 34,
               height: 34,
               borderRadius: 10,
               background: 'linear-gradient(135deg, #157A4F, #1aa862)',
               display: 'flex',
               alignItems: 'center',
               justifyContent: 'center'
             }}>
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                 <polygon
                   points="12,3 19,7 19,17 12,21 5,17 5,7"
                   stroke="white"
                   strokeWidth="2"
                   strokeLinejoin="round"
                 />
               </svg>
             </div>
          <span style={{
            fontWeight: 800,
            fontSize: 20,
            color: '#157A4F',
          }}>
            GOLO
          </span>
        </Link>
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.6, opacity: 0.9 }}>Discover the best local deals and experiences in your city. From dining to wellness, we've got you covered.</p>
        </div>
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: 16, fontSize: 15 }}>Company</h4>
          {['About Us','Careers','Partner with us','Blog'].map(item => (
            <div key={item} style={{ fontSize: 13, marginBottom: 10, opacity: 0.85, cursor: 'pointer' }}>{item}</div>
          ))}
        </div>
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: 16, fontSize: 15 }}>Support</h4>
          {['Help Center','Privacy Policy','Terms of Service','Contact'].map(item => (
            <div key={item} style={{ fontSize: 13, marginBottom: 10, opacity: 0.85, cursor: 'pointer' }}>{item}</div>
          ))}
        </div>
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: 16, fontSize: 15 }}>Install App</h4>
          <p style={{ fontSize: 12, opacity: 0.85, marginBottom: 16 }}>Get the best deals directly on your phone.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[{icon:'A', label:'App Store'}, {icon:'G', label:'Google Play'}].map(app => (
              <button key={app.label} style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#fff', borderRadius: 10, padding: '10px 16px', border: 'none', cursor: 'pointer' }}>
                <div style={{ width: 28, height: 28, borderRadius: 6, background: '#157A4F', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 }}>{app.icon}</div>
                <span style={{ color: '#333', fontWeight: 600, fontSize: 14 }}>{app.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.3)', padding: '16px 24px', textAlign: 'center', fontSize: 12, opacity: 0.8 }}>
        © 2024 GOLO Local Technologies Pvt Ltd. All rights reserved.
      </div>
    </footer>
  )
}
