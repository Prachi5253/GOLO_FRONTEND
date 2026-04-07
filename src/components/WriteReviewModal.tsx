'use client'
import { useState } from 'react'

interface Props { onClose: () => void }

export default function WriteReviewModal({ onClose }: Props) {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [review, setReview] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (!rating) { alert('Please select a rating'); return }
    setSubmitted(true)
    setTimeout(() => onClose(), 1400)
  }

  return (
    <div style={{ position:'fixed', inset:0, zIndex:1000, background:'rgba(0,0,0,0.65)', display:'flex', alignItems:'center', justifyContent:'center', padding:20 }}>
      <div style={{ background:'#FDF6E3', borderRadius:18, padding:'32px 32px 28px', width:'100%', maxWidth:500, position:'relative', boxShadow:'0 20px 60px rgba(0,0,0,0.3)' }}>

        {/* X close button */}
        <button onClick={onClose} style={{ position:'absolute', top:14, right:14, width:30, height:30, borderRadius:999, background:'rgba(0,0,0,0.08)', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, color:'#555', lineHeight:1 }}>×</button>

        {submitted ? (
          <div style={{ textAlign:'center', padding:'20px 0' }}>
            <div style={{ fontSize:44, marginBottom:10 }}>✅</div>
            <h3 style={{ fontWeight:700, fontSize:19, color:'#157A4F' }}>Review Posted!</h3>
            <p style={{ color:'#777', fontSize:13, marginTop:6 }}>Thank you for sharing your experience.</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:26 }}>
              <div style={{ width:42, height:42, borderRadius:12, background:'rgba(0,0,0,0.08)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="1.8">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                </svg>
              </div>
              <div>
                <h2 style={{ fontWeight:700, fontSize:19, color:'#1a1a1a' }}>Write a Review</h2>
                <p style={{ fontSize:12.5, color:'#888', marginTop:2 }}>Share your experience with other GOLO members</p>
              </div>
            </div>

            {/* Overall Rating */}
            <div style={{ marginBottom:22 }}>
              <label style={{ fontWeight:600, fontSize:13.5, color:'#1a1a1a', display:'block', marginBottom:10 }}>Overall Rating</label>
              <div style={{ display:'flex', gap:4 }}>
                {[1,2,3,4,5].map(star => (
                  <span key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}
                    style={{ fontSize:30, cursor:'pointer', color:star<=(hover||rating)?'#F5B849':'#e0cfa0', transition:'color 0.12s', userSelect:'none' }}
                  >★</span>
                ))}
              </div>
            </div>

            {/* Review textarea */}
            <div style={{ marginBottom:24 }}>
              <label style={{ fontWeight:600, fontSize:13.5, color:'#1a1a1a', display:'block', marginBottom:10 }}>Your Review</label>
              <textarea
                value={review}
                onChange={e => setReview(e.target.value)}
                placeholder="What did you love about this deal? How was the service?"
                style={{ width:'100%', minHeight:115, padding:'13px 14px', border:'1.5px solid #e0d0a0', borderRadius:10, fontSize:13.5, color:'#333', background:'#fff', resize:'vertical', outline:'none', fontFamily:'inherit', lineHeight:1.6 }}
              />
            </div>

            {/* Actions row */}
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
              <div style={{ display:'flex', gap:8 }}>
                <button style={{ display:'flex', alignItems:'center', gap:6, padding:'8px 14px', borderRadius:8, border:'1.5px solid #ccc', background:'#fff', cursor:'pointer', fontSize:13, fontWeight:500, color:'#333' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg>
                  Add Photos
                </button>
                <button style={{ display:'flex', alignItems:'center', gap:6, padding:'8px 14px', borderRadius:8, border:'1.5px solid #ccc', background:'#fff', cursor:'pointer', fontSize:13, fontWeight:500, color:'#333' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                  Upload Menu
                </button>
              </div>
              <button onClick={handleSubmit} style={{ padding:'10px 26px', background:'#F5B849', color:'black',fontWeight:'bold', borderRadius:10, border:'none', fontWeight:700, fontSize:14.5, cursor:'pointer' }}>
                Post Review
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
