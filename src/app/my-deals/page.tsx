'use client'
import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

type Tab = 'All Deals' | 'Active' | 'Claimed' | 'Redeemed' | 'Expired'

const deals = [
  { id:1, status:'Active', badge:'-50%', badgeColor:'#E04F4D', merchant:'GOURMET GARDEN', merchantColor:'#E04F4D', title:'50% Off Signature Dinner Menu', expires:'Expires Oct 24, 2024', action:'Redeem Now', img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=200&fit=crop' },
  { id:2, status:'Claimed', badge:'BOGO', badgeColor:'#7B4FBF', merchant:'LUMINA CINEMA', merchantColor:'#7B4FBF', title:'Buy 1 Get 1 Free Movie Ticket', expires:'Expires Oct 15, 2024', action:'View Code', img:'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=200&fit=crop' },
  { id:3, status:'Redeemed', badge:'FREE', badgeColor:'#157A4F', merchant:'URBAN FITNESS', merchantColor:'#E04F4D', title:'7-Day Unlimited Premium Pass', expires:'Redeemed on Oct 08, 2024', action:'View Offer', img:'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=200&fit=crop' },
  { id:4, status:'Expired', badge:'$5 OFF', badgeColor:'#aaa', merchant:'BREW & BEAN', merchantColor:'#aaa', title:'Coffee & Pastry Morning Bundle', expires:'Expires Sep 30, 2024', action:'View Offer', img:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=200&fit=crop' },
  { id:5, status:'Active', badge:'FREE', badgeColor:'#157A4F', merchant:'TECHHUB REPAIR', merchantColor:'#157A4F', title:'Screen Protector Installation', expires:'Expires Oct 29, 2024', action:'Redeem Now', img:'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=200&fit=crop' },
  { id:6, status:'Claimed', badge:'-30%', badgeColor:'#E04F4D', merchant:'ELITE CAR WASH', merchantColor:'#F5B849', title:'Full Exterior Gold Service', expires:'Expires Oct 21, 2024', action:'View Code', img:'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=200&fit=crop' },
]

const statusColor: Record<string,string> = { Active:'#157A4F', Claimed:'#7B4FBF', Redeemed:'#157A4F', Expired:'#888' }
const statusBg: Record<string,string> = { Active:'#e8f5ef', Claimed:'#f3e8ff', Redeemed:'#e8f5ef', Expired:'#f0f0f0' }

export default function MyDealsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('All Deals')
  const filtered = activeTab === 'All Deals' ? deals : deals.filter(d => d.status === activeTab)

  return (
    <div style={{ minHeight:'100vh', background:'#fff' }}>
      <Navbar />
      <div style={{ maxWidth:1160, margin:'0 auto', padding:'36px 24px 0' }}>

        {/* Header */}
        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:6 }}>
          <div>
            <h1 style={{ fontWeight:800, fontSize:26, color:'#1a1a1a', marginBottom:4 }}>My Deals</h1>
            <p style={{ color:'#888', fontSize:13 }}>Track and manage your active savings and past redemptions.</p>
          </div>
          <button style={{ display:'flex', alignItems:'center', gap:7, padding:'8px 16px', borderRadius:8, border:'1.5px solid #d5d5d5', background:'#fff', cursor:'pointer', fontSize:13, fontWeight:500, color:'#333', marginTop:4 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            Discovery View
          </button>
        </div>

        {/* Stats */}
<div
  style={{
    background: '#fff',
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 16,
    marginBottom: 28,
  }}
>
  {[
    { icon: "🏷", label: "ACTIVE SAVINGS", value: "4", highlight: true },
    { icon: "⏰", label: "CLAIMED CODES", value: "2", highlight: false },
    { icon: "✅", label: "TOTAL REDEEMED", value: "12", highlight: false },
    { icon: "📤", label: "EXPIRED", value: "1", highlight: false },
  ].map((s, index) => (
    <div
      key={index}
      style={{
        background: "#f8f8f8",
        borderRadius: 14,
        padding: "16px 18px",
        border: "1px solid #a6a6a6",
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}
    >
      {/* ICON */}
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: 10,
          background: s.highlight ? "#fff4e5" : "#f6f6f6",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 16,
        }}
      >
        {s.icon}
      </div>

      {/* TEXT (LABEL + VALUE) */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span
          style={{
            fontSize: 11,
            color: "#9a9a9a",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}
        >
          {s.label}
        </span>

        <span
          style={{
            fontWeight: 700,
            fontSize: 22,
            color: "#111",
            marginTop: 2,
          }}
        >
          {s.value}
        </span>
      </div>
    </div>
  ))}
</div>

        {/* Grid: deals + sidebar */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 268px', gap:28 }}>
          <div>
            {/* Filter bar */}
            <div style={{ display:'flex', alignItems:'center', gap:0, background:'#fff', border:'1px solid #ebebeb', borderRadius:10, padding:'5px 10px', marginBottom:20, flexWrap:'wrap' }}>
              {(['All Deals','Active','Claimed','Redeemed','Expired'] as Tab[]).map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding:'5px 13px', borderRadius:7, border:'none', background:activeTab===tab?'#f0ece4':'transparent', fontWeight:activeTab===tab?600:400, color:activeTab===tab?'#1a1a1a':'#777', cursor:'pointer', fontSize:13 }}>{tab}</button>
              ))}
              <div style={{ width:1, height:20, background:'#e5e5e5', margin:'0 8px' }}/>
              <div style={{ position:'relative', flex:1, minWidth:120 }}>
                <svg style={{ position:'absolute', left:8, top:'50%', transform:'translateY(-50%)', color:'#ccc' }} width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                <input placeholder="Filter by merchant..." style={{ width:'100%', padding:'5px 8px 5px 26px', border:'none', fontSize:13, background:'transparent', outline:'none', color:'#555' }}/>
              </div>
              <button style={{ display:'flex', alignItems:'center', gap:5, padding:'5px 12px', borderRadius:6, border:'1px solid #e5e5e5', background:'#fff', cursor:'pointer', fontSize:13, fontWeight:500, whiteSpace:'nowrap', color:'#555' }}>
                ↕ Newest First
              </button>
            </div>

            {/* Deal cards */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:16 }}>
              {filtered.map(deal => (
                <div key={deal.id} style={{ background:'#fff', borderRadius:14, border:'1px solid ', overflow:'hidden', opacity:deal.status==='Expired'?0.72:1 }}>
                  <div style={{ position:'relative', height:128, overflow:'hidden' }}>
                    <img src={deal.img} alt={deal.title} style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
                    <span style={{ position:'absolute', top:9, left:9, fontSize:11, fontWeight:600, color:statusColor[deal.status], background:statusBg[deal.status], padding:'2px 9px', borderRadius:999 }}>{deal.status}</span>
                    <span style={{ position:'absolute', top:9, right:9, fontSize:11, fontWeight:700, background:deal.badgeColor, color:'#fff', padding:'2px 9px', borderRadius:999 }}>{deal.badge}</span>
                  </div>
                  <div style={{ padding:'13px 13px 13px' }}>
                    <div style={{ fontSize:10, fontWeight:700, color:deal.merchantColor, letterSpacing:'0.6px', marginBottom:5, textTransform:'uppercase' }}>{deal.merchant}</div>
                    <div style={{ fontWeight:700, fontSize:13.5, color:'#1a1a1a', marginBottom:9, lineHeight:1.4 }}>{deal.title}</div>
                    <div style={{ display:'flex', alignItems:'center', gap:5, fontSize:11.5, color:'#999', marginBottom:13 }}>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                      {deal.expires}
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:7 }}>
                      <button style={{ flex:1, padding:'9px', borderRadius:8, border:'none', background:deal.status==='Expired'?'#f5f2ec':'#F5B849', color:deal.status==='Expired'?'#aaa':'#fff', fontWeight:600, fontSize:13, cursor:deal.status==='Expired'?'default':'pointer' }}>{deal.action}</button>
                      <button style={{ width:30, height:30, borderRadius:7, border:'1px solid #e5e5e5', background:'#fff', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'#bbb', fontSize:17 }}>⋯</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:24, paddingTop:16, borderTop:'1px solid #f0ece4', fontSize:13, color:'#888' }}>
              <span>Showing 1 to {filtered.length} of {deals.length} deals</span>
              <div style={{ display:'flex', gap:6 }}>
                {['Previous','1','2','Next'].map((p,i) => (
                  <button key={p} style={{ padding:'6px '+(i===1||i===2?'11':'13')+'px', borderRadius:7, border:i===1?'none':'1px solid #e5e5e5', background:i===1?'#F5B849':'#fff', color:i===1?'#fff':'#555', fontWeight:i===1?700:400, cursor:'pointer', fontSize:13 }}>{p}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            {/* Quick Tips */}
            <div style={{ background:'#fff', borderRadius:14, padding:'18px', border:'1px solid #ebebeb' }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:16 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F5B849" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                <span style={{ fontWeight:700, fontSize:15, color:'#1a1a1a' }}>Quick Tips</span>
              </div>
              {[
                { bg:'#e8f5ef', stroke:'#157A4F', icon:'check', tip:'Always present your QR code to the merchant staff before ordering.' },
                { bg:'#fff8ee', stroke:'#F9A641', icon:'clock', tip:'Most deals are valid for 30 days. Check individual card expiry dates.' },
                { bg:'#f5f5f5', stroke:'#aaa', icon:'tag', tip:'You can use one deal per transaction unless specified otherwise.' },
              ].map((t,i) => (
                <div key={i} style={{ display:'flex', gap:10, alignItems:'flex-start', marginBottom:14 }}>
                  <div style={{ width:22, height:22, borderRadius:999, background:t.bg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, marginTop:1 }}>
                    {t.icon==='check' && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={t.stroke} strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
                    {t.icon==='clock' && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={t.stroke} strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}
                    {t.icon==='tag' && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={t.stroke} strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/></svg>}
                  </div>
                  <p style={{ fontSize:12.5, color:'#555', lineHeight:1.55 }}>{t.tip}</p>
                </div>
              ))}
              <div style={{ paddingTop:12, borderTop:'1px solid #f0ece4' }}>
                <a href="#" style={{ color:'#F5B849', fontWeight:600, fontSize:13, textDecoration:'none' }}>Full Redemption Policy ›</a>
              </div>
            </div>

            {/* Need Help — dashed */}
            <div style={{ borderRadius:14, padding:'18px', border:'1.5px dashed #ccc', background:'#fff' }}>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:5, color:'#1a1a1a' }}>Need help?</div>
              <p style={{ fontSize:12.5, color:'#888', marginBottom:14, lineHeight:1.5 }}>Having trouble redeeming a deal or finding your receipt?</p>
              {['Help Center','Chat Support'].map(btn => (
                <button key={btn} style={{ width:'100%', marginBottom:8, padding:'9px 14px', borderRadius:9, border:'1px solid #e5e5e5', background:'#fff', cursor:'pointer', fontSize:13, fontWeight:500, color:'#333', display:'flex', alignItems:'center', justifyContent:'center', gap:7 }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                  {btn}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div style={{ marginBottom:48 }}/>
      <Footer />
    </div>
  )
}
