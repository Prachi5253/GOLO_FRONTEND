'use client'
import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WriteReviewModal from '@/components/WriteReviewModal'

const reviews = [
  { id:1, name:'Sarah Johnson', avatar:'https://i.pravatar.cc/40?img=47', rating:5, time:'2 days ago', verified:true, likes:12, text:'The Signature Tasting Menu was absolutely divine! Every course was balanced perfectly. The service was also top-notch. Highly recommend claiming this deal while it lasts.' },
  { id:2, name:'Marcus Chen', avatar:'https://i.pravatar.cc/40?img=12', rating:4, time:'1 week ago', verified:true, likes:5, text:'Great atmosphere and solid food. The discount made it an incredible value. Only reason for 4 stars was a slight delay in seating despite our reservation.' },
  { id:3, name:'Elena Rodriguez', avatar:'https://i.pravatar.cc/40?img=45', rating:5, time:'Oct 24, 2024', verified:true, likes:28, text:"Hidden gem in the city! This bistro knows how to handle seasonal ingredients. The claim process was smooth and the staff welcomed the coupon with a smile." },
]

const ratingBreakdown = [
  { stars:5, pct:78, color:'#F5B849' },
  { stars:4, pct:12, color:'#F5B849' },
  { stars:3, pct:6, color:'#F5B849' },
  { stars:2, pct:3, color:'#F5B849' },
  { stars:1, pct:1, color:'#F5B849' },
]

function Stars({ count, size=16 }: { count:number; size?:number }) {
  return (
    <span style={{ display:'inline-flex', gap:2 }}>
      {[1,2,3,4,5].map(s => (
        <span key={s} style={{ color:s<=count?'#F5B849':'#e0d5c0', fontSize:size }}>★</span>
      ))}
    </span>
  )
}

export default function RatingsPage() {
  const [showModal, setShowModal] = useState(true)
  const [sort, setSort] = useState<'Recommended'|'Newest'|'Highest'>('Recommended')
  const [likes, setLikes] = useState<Record<number,number>>({ 1:12, 2:5, 3:28 })

  return (
    <div style={{ minHeight:'100vh', background:'#fff' }}>
      <Navbar/>
      {showModal && <WriteReviewModal onClose={() => setShowModal(false)}/>}

      {/* Breadcrumb */}
      <div style={{ background:'#fff', borderBottom:'1px solid #f0ece4' }}>
        <div style={{ maxWidth:1160, margin:'0 auto', padding:'12px 24px', fontSize:13, color:'#888', display:'flex', gap:6, alignItems:'center' }}>
          <span style={{ cursor:'pointer', color:'#555' }}>Home</span>
          <span style={{ color:'#ccc' }}>›</span>
          <span style={{ cursor:'pointer', color:'#555' }}>Restaurants</span>
          <span style={{ color:'#ccc' }}>›</span>
          <span style={{ cursor:'pointer', color:'#555' }}>The Gourmet Bistro</span>
          <span style={{ color:'#ccc' }}>›</span>
          <span style={{ color:'#F5B849', fontWeight:600 }}>Ratings & Reviews</span>
        </div>
      </div>

      <div style={{ maxWidth:1160, margin:'0 auto', padding:'24px 24px 0', display:'grid', gridTemplateColumns:'1fr 310px', gap:28 }}>
        {/* LEFT */}
        <div>
          {/* Merchant header card */}
          <div style={{ background:'#fff', borderRadius:14, padding:'20px 22px', marginBottom:20, display:'flex', alignItems:'center', gap:18, border:'1px solid #ebebeb' }}>
            <div style={{ width:70, height:70, borderRadius:14, background:'#1a1a1a', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              <span style={{ color:'#F5B849', fontWeight:800, fontSize:20 }}>GB</span>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
                <span style={{ fontSize:12, color:'#157A4F', fontWeight:600, display:'flex', alignItems:'center', gap:4 }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  Verified Merchant
                </span>
                <span style={{ fontSize:12, color:'#aaa' }}>• Fine Dining • French Cuisine</span>
              </div>
              <h1 style={{ fontWeight:800, fontSize:24, color:'#1a1a1a', lineHeight:1.2 }}>The Gourmet Bistro</h1>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:5 }}>
                <Stars count={4} size={17}/>
                <span style={{ fontWeight:700, fontSize:15, color:'#1a1a1a' }}>4.8</span>
                <span style={{ color:'#aaa', fontSize:13 }}>(1,245 Reviews)</span>
              </div>
            </div>
            <div style={{ display:'flex', gap:10 }}>
              {/* Share button — arrow-up-from-square style */}
              <button style={{ display:'flex', alignItems:'center', gap:7, padding:'8px 16px', borderRadius:9, border:'1.5px solid #e5e5e5', background:'#fff', cursor:'pointer', fontSize:13, fontWeight:500, color:'#333' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8"/>
                  <polyline points="16 6 12 2 8 6"/>
                  <line x1="12" y1="2" x2="12" y2="15"/>
                </svg>
                Share
              </button>
              <button onClick={() => setShowModal(true)} style={{ display:'flex', alignItems:'center', gap:7, padding:'8px 16px', borderRadius:9, border:'none', background:'#157A4F', color:'#fff', cursor:'pointer', fontSize:13, fontWeight:600 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                </svg>
                Message
              </button>
            </div>
          </div>

          {/* Rating summary */}
          <div style={{ background:'#fff', borderRadius:14, padding:'20px 22px', marginBottom:20, border:'1px solid #ebebeb' }}>
            <div style={{ display:'flex', gap:36, alignItems:'center' }}>
              <div style={{ textAlign:'center', flexShrink:0 }}>
                <div style={{ fontWeight:800, fontSize:50, color:'#1a1a1a', lineHeight:1 }}>4.8</div>
                <div style={{ marginTop:6, marginBottom:6 }}><Stars count={4} size={18}/></div>
                <div style={{ fontSize:11, color:'#aaa', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.4px' }}>STORE AVERAGE</div>
              </div>
              <div style={{ flex:1 }}>
                {ratingBreakdown.map(row => (
                  <div key={row.stars} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
                    <span style={{ fontSize:13, color:'#555', width:46, flexShrink:0 }}>{row.stars} Stars</span>
                    <div style={{ flex:1, height:8, background:'#f0ece4', borderRadius:999, overflow:'hidden' }}>
                      <div style={{ width:`${row.pct}%`, height:'100%', background:'#F5B849', borderRadius:999 }}/>
                    </div>
                    <span style={{ fontSize:13, color:'#555', width:34, textAlign:'right', flexShrink:0 }}>{row.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Customer Reviews */}
          <div style={{ background:'#fff', borderRadius:14, padding:'20px 22px', border:'1px solid #ebebeb' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
              <h2 style={{ fontWeight:700, fontSize:17, color:'#1a1a1a' }}>Customer Reviews</h2>
              <div style={{ display:'flex', alignItems:'center', gap:8, fontSize:13 }}>
                <span style={{ color:'#888' }}>Sort by:</span>
                {(['Recommended','Newest','Highest'] as const).map(s => (
                  <button key={s} onClick={() => setSort(s)} style={{ padding:'5px 13px', borderRadius:999, border:'1.5px solid', borderColor:sort===s?'#F5B849':'#e5e5e5', background:sort===s?'#fff8ee':'#fff', color:sort===s?'#F5B849':'#555', fontWeight:sort===s?600:400, cursor:'pointer', fontSize:13 }}>{s}</button>
                ))}
              </div>
            </div>

            {reviews.map((r,i) => (
              <div key={r.id} style={{ paddingBottom:20, marginBottom:i<reviews.length-1?20:0, borderBottom:i<reviews.length-1?'1px solid #f5f2ec':'none' }}>
                <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:10 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                    <img src={r.avatar} alt={r.name} style={{ width:40, height:40, borderRadius:999, objectFit:'cover' }}/>
                    <div>
                      <div style={{ fontWeight:700, fontSize:14, color:'#1a1a1a' }}>{r.name}</div>
                      <div style={{ display:'flex', alignItems:'center', gap:7, marginTop:2 }}>
                        <Stars count={r.rating} size={13}/>
                        <span style={{ fontSize:12, color:'#aaa' }}>• {r.time}</span>
                        {r.verified && <span style={{ fontSize:11, color:'#157A4F', fontWeight:600 }}>Verified Purchase</span>}
                      </div>
                    </div>
                  </div>
                  <button onClick={() => setLikes(l => ({ ...l, [r.id]:l[r.id]+1 }))} style={{ display:'flex', alignItems:'center', gap:5, border:'1.5px solid #e5e5e5', borderRadius:999, padding:'5px 12px', background:'#fff', cursor:'pointer', fontSize:13, color:'#555' }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z"/><path d="M7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3"/></svg>
                    {likes[r.id]}
                  </button>
                </div>
                <p style={{ fontSize:13.5, color:'#444', lineHeight:1.65 }}>{r.text}</p>
                <div style={{ marginTop:10, width:40, height:40, borderRadius:8, background:'#f5f2ec', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg>
                </div>
              </div>
            ))}

            <button style={{ marginTop:14, width:'100%', padding:'11px', borderRadius:9, border:'none', background:'transparent', color:'#F5B849', fontWeight:600, cursor:'pointer', fontSize:14 }}>
              Load More Reviews
            </button>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
          {/* About the Store */}
          <div style={{ background:'#fff', borderRadius:14, padding:'18px', border:'1px solid #ebebeb' }}>
            <h3 style={{ fontWeight:700, fontSize:15, marginBottom:14, color:'#1a1a1a' }}>About the Store</h3>
            <div style={{ display:'flex', alignItems:'flex-start', gap:9, marginBottom:12 }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F5B849" strokeWidth="2" style={{ flexShrink:0, marginTop:2 }}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <div>
                <div style={{ fontSize:13, fontWeight:600, color:'#1a1a1a' }}>123 Main Street, Suite 400</div>
                <div style={{ fontSize:12, color:'#888' }}>San Francisco, CA 94105</div>
              </div>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:9, marginBottom:14 }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F5B849" strokeWidth="2" style={{ flexShrink:0 }}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <div>
                <div style={{ fontSize:12, color:'#157A4F', fontWeight:600 }}>Open Today</div>
                <div style={{ fontSize:13, color:'#1a1a1a' }}>11:00 AM - 09:00 PM</div>
              </div>
            </div>
            {/* Map placeholder */}
            <div style={{ width:'100%', height:110, borderRadius:10, background:'linear-gradient(135deg, #c8dfc8 0%, #a8cfa8 50%, #c5d8f0 100%)', marginBottom:12, position:'relative', overflow:'hidden', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <div style={{ position:'absolute', inset:0, backgroundImage:'repeating-linear-gradient(90deg,transparent,transparent 24px,rgba(255,255,255,0.25) 24px,rgba(255,255,255,0.25) 25px),repeating-linear-gradient(0deg,transparent,transparent 24px,rgba(255,255,255,0.25) 24px,rgba(255,255,255,0.25) 25px)' }}/>
              <div style={{ width:28, height:28, borderRadius:999, background:'#E04F4D', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1, boxShadow:'0 3px 8px rgba(0,0,0,0.2)' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/></svg>
              </div>
              <div style={{ position:'absolute', bottom:6, right:8, fontSize:9, background:'rgba(255,255,255,0.85)', padding:'2px 6px', borderRadius:4, color:'#555', fontWeight:600, letterSpacing:'0.3px' }}>STORE LOCATION</div>
            </div>
            <div style={{ display:'flex', gap:8 }}>
              {['Directions','Website'].map(btn => (
                <button key={btn} style={{ flex:1, padding:'8px', borderRadius:8, border:'1px solid #e5e5e5', background:'#fff', cursor:'pointer', fontSize:12.5, fontWeight:500, color:'#333', display:'flex', alignItems:'center', justifyContent:'center', gap:5 }}>
                  {btn==='Directions' && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>}
                  {btn==='Website' && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>}
                  {btn}
                </button>
              ))}
            </div>
          </div>

          {/* Your Recent Claim */}
          <div style={{ background:'#fff', borderRadius:14, padding:'18px', border:'1px solid #ebebeb' }}>
            <h3 style={{ fontWeight:700, fontSize:11, color:'#aaa', textTransform:'uppercase', letterSpacing:'0.6px', marginBottom:12 }}>YOUR RECENT CLAIM</h3>
            <div style={{ display:'flex', gap:11, marginBottom:14 }}>
              <div style={{ width:52, height:52, borderRadius:10, background:'#1a1a1a', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, overflow:'hidden' }}>
                <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=80&h=80&fit=crop" alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
              </div>
              <div>
                <div style={{ fontWeight:700, fontSize:13.5, color:'#1a1a1a', lineHeight:1.3 }}>50% Off Signature Tasting Menu</div>
                <div style={{ fontSize:11.5, color:'#aaa', marginTop:3 }}>Claim ID: #GOL-82B1-XC</div>
                <span style={{ fontSize:10.5, background:'#e8f5ef', color:'#157A4F', padding:'2px 8px', borderRadius:999, fontWeight:600, display:'inline-block', marginTop:4 }}>Valid thru Dec 31</span>
              </div>
            </div>
            <button style={{ width:'100%', padding:'10px', background:'#1a1a1a', color:'#fff', borderRadius:9, border:'none', fontWeight:600, cursor:'pointer', fontSize:13, marginBottom:8 }}>View QR Code</button>
            <button style={{ width:'100%', padding:'9px', background:'#fff', color:'#333', borderRadius:9, border:'1px solid #e5e5e5', fontWeight:500, cursor:'pointer', fontSize:13, marginBottom:8 }}>Deal Details</button>
            <button style={{ width:'100%', padding:'9px', background:'#f5faf7', color:'#157A4F', borderRadius:9, border:'1px solid #d0e8db', fontWeight:600, cursor:'pointer', fontSize:12.5, display:'flex', alignItems:'center', justifyContent:'center', gap:6 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
              PRINT RECEIPT
            </button>
          </div>

          {/* Helpful Tips */}
          <div style={{ background:'#fff', borderRadius:14, padding:'18px', border:'1px solid #ebebeb' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
              <div style={{ display:'flex', alignItems:'center', gap:7 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                <span style={{ fontWeight:700, fontSize:14, color:'#1a1a1a' }}>Helpful Tips</span>
              </div>
              <div style={{ width:32, height:32, borderRadius:999, border:'1.5px solid #e5e5e5', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              </div>
            </div>
            {['Reserve your table 24h in advance','Mention GOLO upon arrival','Review helps others find great deals','Deal valid for dine-in only'].map((tip,i) => (
              <div key={i} style={{ fontSize:12.5, color:'#555', marginBottom:9, paddingLeft:0, lineHeight:1.4 }}>{tip}</div>
            ))}
          </div>

          {/* Ready for more */}
          <div style={{ background:'#F5B849', borderRadius:14, padding:'18px' }}>
            <h3 style={{ fontWeight:700, fontSize:16, color:'#fff', marginBottom:6 }}>Ready for more?</h3>
            <p style={{ fontSize:13, color:'rgba(255,255,255,0.88)', marginBottom:14, lineHeight:1.5 }}>Explore similar trending deals in San Francisco today.</p>
            <button style={{ width:'100%', padding:'10px', background:'rgba(255,255,255,0.15)', color:'#fff', border:'1.5px solid rgba(255,255,255,0.4)', borderRadius:9, fontWeight:600, cursor:'pointer', fontSize:13 }}>
              Browse Recommended →
            </button>
          </div>
        </div>
      </div>

      <div style={{ marginBottom:48 }}/>
      <Footer/>
    </div>
  )
}
