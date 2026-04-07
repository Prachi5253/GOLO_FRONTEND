'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav style={{
          paddingLeft: '20px',
          paddingRight: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent:'space-between',
      background: '#F5B849',
      position: 'sticky',
      top: 0,
      width: '100%',
      zIndex: 100,
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
    }}>
      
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

        <div style={{
        // width: '100%',

        padding: '0 24px',
        display: 'flex',
        gap: 30,
        alignItems: 'center',
       // ✅ KEY FIX
        height: 70
      }}>

        {/* CENTER: Search + Location */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          flex: 1,
          // maxWidth: 650,
          margin: '0 40px' // ✅ push center properly
        }}>

          {/* Search */}
          <div style={{ flex: 1, position: 'relative' }}>
            <svg
              style={{
                // maxWidth: 400,
                position: 'absolute',
                left: 14,
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#999'
              }}
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>

            <input
              placeholder="Search for deals, shops or categories..."
              style={{
                    width: 400,
                // width: '100%',
                padding: '11px 16px 11px 42px',
                borderRadius: 999,
                border: 'none',
                fontSize: 14,
                background: '#fff'
              }}
            />
          </div>

          {/* Location */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '9px 16px',
            borderRadius: 999,
            fontSize: 13,
            color: '#157A4F',
            fontWeight: 600,
            background: '#fff',
            whiteSpace: 'nowrap'
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            Kolhapur, MH
          </div>
        </div>

        {/* RIGHT: Links + Icons */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14 // tighter grouping
        }}>

          {/* Links */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8
          }}>
            <Link href="/" style={{
              padding: '8px 12px',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 600,
              textDecoration: 'none',
              color: '#fff',
              
            }}>
              Home
            </Link>

            <Link href="/my-deals" style={{
              padding: '8px 12px',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 600,
              textDecoration: 'none',
              color: '#fff',
              background: pathname === '/my-deals' ? 'rgba(255,255,255,0.25)' : 'transparent'
            }}>
              My Deals
            </Link>

            <Link href="/" style={{
              padding: '8px 12px',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 600,
              textDecoration: 'none',
              color: '#fff'
            }}>
              Favorites
            </Link>
          </div>

          {/* Bell */}
          <Link href="/notifications" style={{
            position: 'relative',
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 01-3.46 0"/>
            </svg>

            <span style={{
              position: 'absolute',
              top: -4,
              right: -4,
              background: '#E04F4D',
              color: '#fff',
              borderRadius: 999,
              fontSize: 10,
              fontWeight: 700,
              minWidth: 18,
              height: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              2
            </span>
          </Link>

          {/* Profile */}
          <div style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#157A4F" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>

        </div>

      </div>
    </nav>
  )
}