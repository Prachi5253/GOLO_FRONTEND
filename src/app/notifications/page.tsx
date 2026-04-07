'use client'
import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

type NotifTab = 'All' | 'Unread' | 'Deals' | 'Rewards' | 'Coupons'

const notifications = [
  { id:1, group:'TODAY', iconBg:'#f5f2ec', icon:'tag', title:'New Deal: 50% Off Signature Thali', dot:true, desc:'Enjoy a feast at Rajdhani Thali. Valid for the next 24 hours only!', time:'2 hours ago', unread:true, actions:[{label:'View Deal',primary:true}], type:'Deals' },
  { id:2, group:'TODAY', iconBg:'#fff8ee', icon:'star', title:'Points Milestone Reached!', dot:true, desc:'You just earned 500 GOLO points. Check your rewards balance.', time:'5 hours ago', unread:true, actions:[{label:'View Rewards',primary:true}], type:'Rewards' },
  { id:3, group:'THIS WEEK', iconBg:'#e8f5ef', icon:'gift', title:'Claim Your Weekend Coupon', dot:false, desc:'Get extra Rs. 200 off on any wellness service above Rs. 1,000.', time:'2 days ago', unread:false, actions:[{label:'Claim Coupon',primary:true},{label:'Dismiss',primary:false}], type:'Coupons' },
  { id:4, group:'THIS WEEK', iconBg:'#f0ece4', icon:'clock', title:'Appointment Reminder', dot:false, desc:'Your spa session at Azure Wellness is scheduled for tomorrow at 10 AM.', time:'3 days ago', unread:false, actions:[{label:'View Details',primary:true}], type:'All' },
]

const IconComp = ({ type, stroke }: { type:string; stroke:string }) => {
  if (type==='tag') return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
  if (type==='star') return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
  if (type==='gift') return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"/></svg>
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
}

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState<NotifTab>('All')
  const [read, setRead] = useState<Set<number>>(new Set())
  const [dismissed, setDismissed] = useState<Set<number>>(new Set())

  const markAllRead = () => setRead(new Set(notifications.map(n => n.id)))

  const filtered = notifications
    .filter(n => !dismissed.has(n.id))
    .filter(n => {
      if (activeTab==='All') return true
      if (activeTab==='Unread') return n.unread && !read.has(n.id)
      return n.type===activeTab
    })

  const grouped: Record<string, typeof notifications> = {}
  filtered.forEach(n => { if (!grouped[n.group]) grouped[n.group]=[]; grouped[n.group].push(n) })

  const unreadCount = notifications.filter(n => n.unread && !read.has(n.id)).length

  return (
    <div style={{ minHeight:'100vh', background:'#fff' }}>
      <Navbar/>
      <div style={{ maxWidth:1160, margin:'0 auto', padding:'36px 24px 0', display:'grid', gridTemplateColumns:'1fr 300px', gap:28 }}>

        {/* LEFT */}
        <div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:22 }}>
            <h1 style={{ fontWeight:800, fontSize:26, color:'#1a1a1a' }}>Notifications</h1>
            <button onClick={markAllRead} style={{ color:'#157A4F', fontWeight:600, fontSize:14, background:'none', border:'none', cursor:'pointer' }}>Mark all as read</button>
          </div>

          {/* Tabs */}
          <div style={{ display:'flex', gap:8, marginBottom:24 }}>
            {(['All','Unread','Deals','Rewards','Coupons'] as NotifTab[]).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding:'6px 18px', borderRadius:999, border:'1.5px solid', borderColor:activeTab===tab?'#157A4F':'#e5e5e5', background:activeTab===tab?'#157A4F':'#fff', color:activeTab===tab?'#fff':'#555', fontWeight:activeTab===tab?600:400, cursor:'pointer', fontSize:13.5 }}>{tab}</button>
            ))}
          </div>

          {Object.entries(grouped).map(([group, items]) => (
            <div key={group}>
              <div style={{ fontSize:11, fontWeight:700, color:'#aaa', letterSpacing:'0.8px', textTransform:'uppercase', marginBottom:10 }}>{group}</div>
              {items.map(notif => {
                const isUnread = notif.unread && !read.has(notif.id)
                return (
                  <div key={notif.id} style={{ background:'#fff', borderRadius:12, padding:16, marginBottom:10, border:'1px solid #ebebeb', transition:'box-shadow 0.2s' }}>
                    <div style={{ display:'flex', gap:12, alignItems:'flex-start' }}>
                      <input type="checkbox" checked={read.has(notif.id)} onChange={() => setRead(r => { const nr=new Set(r); nr.has(notif.id)?nr.delete(notif.id):nr.add(notif.id); return nr })} style={{ marginTop:5, cursor:'pointer', accentColor:'#157A4F' }}/>
                      <div style={{ width:36, height:36, borderRadius:10, background:notif.iconBg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                        <IconComp type={notif.icon} stroke={notif.icon==='star'?'#F5B849':notif.icon==='gift'?'#157A4F':notif.icon==='clock'?'#888':'#888'}/>
                      </div>
                      <div style={{ flex:1 }}>
                        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between' }}>
                          <div style={{ fontWeight:700, fontSize:14.5, color:'#1a1a1a', display:'flex', alignItems:'center', gap:7 }}>
                            {notif.title}
                            {isUnread && <span style={{ width:7, height:7, borderRadius:999, background:'#E04F4D', display:'inline-block', flexShrink:0 }}/>}
                          </div>
                          <button style={{ background:'none', border:'none', cursor:'pointer', color:'#ccc', fontSize:18, flexShrink:0, marginLeft:8 }}>⋯</button>
                        </div>
                        <p style={{ fontSize:13, color:'#666', marginTop:3, lineHeight:1.5 }}>{notif.desc}</p>
                        <div style={{ fontSize:12, color:'#bbb', marginTop:5, marginBottom:12 }}>{notif.time}</div>
                        <div style={{ display:'flex', gap:8 }}>
                          {notif.actions.map(action => (
                            <button key={action.label}
                              onClick={() => action.label==='Dismiss' && setDismissed(d => new Set([...d, notif.id]))}
                              style={{ padding:'7px 16px', borderRadius:8, border:action.primary?'none':'1.5px solid #d0d0d0', background:action.primary?'#157A4F':'#fff', color:action.primary?'#fff':'#555', fontWeight:600, fontSize:13, cursor:'pointer' }}>
                              {action.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ))}

          {filtered.length===0 && (
            <div style={{ textAlign:'center', padding:'60px 0', color:'#bbb' }}>
              <div style={{ fontSize:44, marginBottom:10 }}>🔔</div>
              <p style={{ fontSize:15, fontWeight:600, color:'#888' }}>No notifications</p>
              <p style={{ fontSize:13, marginTop:4 }}>Check back later for updates.</p>
            </div>
          )}
        </div>

        {/* RIGHT SIDEBAR */}
        <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
          {/* Summary card */}
          <div style={{ background:'#fff', borderRadius:14, padding:'18px', border:'1px solid #ebebeb' }}>
            <h3 style={{ fontWeight:700, fontSize:16, marginBottom:16, color:'#1a1a1a' }}>Notification Summary</h3>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:13 }}>
              <span style={{ fontSize:13.5, color:'#555' }}>Unread Notifications</span>
              {unreadCount>0
                ? <span style={{ background:'#F9A641', color:'#fff', padding:'2px 10px', borderRadius:999, fontWeight:700, fontSize:12 }}>{unreadCount} New</span>
                : <span style={{ fontWeight:700, fontSize:15, color:'#1a1a1a' }}>0</span>}
            </div>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:13 }}>
              <span style={{ fontSize:13.5, color:'#555' }}>Active Coupons</span>
              <span style={{ fontWeight:700, fontSize:15, color:'#1a1a1a' }}>5</span>
            </div>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
              <span style={{ fontSize:13.5, color:'#555' }}>Available Points</span>
              <span style={{ fontWeight:700, fontSize:15, color:'#157A4F' }}>2,450 pts</span>
            </div>
            <div style={{ borderTop:'1px solid #f0ece4', paddingTop:14 }}>
              <div style={{ fontSize:10, color:'#aaa', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.6px', marginBottom:10 }}>RECENT MILESTONE</div>
              <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                <div style={{ width:30, height:30, borderRadius:999, background:'#e8f5ef', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#157A4F" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <div>
                  <div style={{ fontWeight:700, fontSize:13 }}>Gold Member Status</div>
                  <div style={{ fontSize:11.5, color:'#aaa' }}>Unlocked on Oct 10</div>
                </div>
              </div>
            </div>
          </div>

          {/* Featured deal card */}
          <div style={{ background:'#fff', borderRadius:14, overflow:'hidden', border:'1px solid #ebebeb' }}>
            <div style={{ height:155, background:'linear-gradient(160deg, #2d3a2e 0%, #4a3520 100%)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:60, position:'relative' }}>
              🛁
              <span style={{ position:'absolute', top:10, left:10, fontSize:10, fontWeight:700, background:'#E04F4D', color:'#fff', padding:'3px 9px', borderRadius:999 }}>FEATURED</span>
            </div>
            <div style={{ padding:'14px 16px' }}>
              <div style={{ fontWeight:700, fontSize:15, color:'#1a1a1a', marginBottom:3 }}>Signature Wellness Day</div>
              <div style={{ fontSize:12.5, color:'#888', marginBottom:13 }}>Special price Rs. 1,200</div>
              <button style={{ width:'100%', padding:'10px', background:'#F5B849', color:'#fff', border:'none', borderRadius:9, fontWeight:700, cursor:'pointer', fontSize:13.5 }}>Claim Now</button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom:48 }}/>
      <Footer/>
    </div>
  )
}
