import { useState, useEffect, useRef } from "react";

// ── GOOGLE FONTS ─────────────────────────────────────────────────────────────
const FontLoader = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);
  return null;
};

// ── WPU PALETTE (from logo: deep navy + gold + white) ────────────────────────
const T = {
  bg0:       "#04091A",   // deepest bg
  bg1:       "#080F22",   // page bg
  bg2:       "#0D1730",   // card bg
  bg3:       "#122040",   // elevated card
  bg4:       "#1A2E54",   // hover state
  gold:      "#C8941A",   // WPU gold primary
  goldLight: "#E8B84B",   // lighter gold
  goldDim:   "#7A5610",   // muted gold
  goldGlow:  "rgba(200,148,26,0.15)",
  navy:      "#1B3A9E",   // WPU navy
  navyLight: "#2E54CC",
  border:    "rgba(200,148,26,0.18)",
  borderSub: "rgba(200,148,26,0.08)",
  text:      "#E8EEFF",
  textMid:   "#9AABD4",
  textDim:   "#5A6B96",
  success:   "#22C55E",
  danger:    "#EF4444",
  warn:      "#F59E0B",
};

// ── GLOBAL STYLES ──────────────────────────────────────────────────────────
const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: ${T.bg1};
    color: ${T.text};
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    line-height: 1.6;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: ${T.bg1}; }
  ::-webkit-scrollbar-thumb { background: ${T.goldDim}; border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: ${T.gold}; }

  ::selection { background: rgba(200,148,26,0.3); color: #fff; }

  @keyframes fadeUp {
    from { opacity:0; transform:translateY(18px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity:0; } to { opacity:1; }
  }
  @keyframes shimmer {
    0%   { background-position: -400px 0; }
    100% { background-position: 400px 0; }
  }
  @keyframes pulseGold {
    0%,100% { box-shadow: 0 0 0 0 rgba(200,148,26,0.4); }
    50%      { box-shadow: 0 0 0 8px rgba(200,148,26,0); }
  }
  @keyframes borderFlow {
    0%   { background-position: 0% 50%; }
    100% { background-position: 200% 50%; }
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes slideIn {
    from { opacity:0; transform:translateX(-16px); }
    to   { opacity:1; transform:translateX(0); }
  }
  @keyframes notif {
    0%   { opacity:0; transform:translateY(-10px) scale(0.96); }
    100% { opacity:1; transform:translateY(0) scale(1); }
  }

  .fade-up { animation: fadeUp 0.45s cubic-bezier(0.22,1,0.36,1) both; }
  .fade-in { animation: fadeIn 0.3s ease both; }

  input, select, textarea {
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
  }

  button { cursor: pointer; font-family: 'DM Sans', sans-serif; }

  table { border-collapse: collapse; width: 100%; }

  .grad-text {
    background: linear-gradient(135deg, ${T.goldLight} 0%, ${T.gold} 50%, #A0720F 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

// ── MOCK DATA ──────────────────────────────────────────────────────────────
const USERS = [
  { id:"S001", role:"student",  name:"Clyde Manus",      email:"clyde@wpu.ac.pg",     password:"student123" },
  { id:"R001", role:"registrar",name:"Ms. Tina Wagi",    email:"registrar@wpu.ac.pg", password:"reg123" },
  { id:"SS01", role:"services", name:"Mr. Jack Mondo",   email:"services@wpu.ac.pg",  password:"svc123" },
  { id:"L001", role:"lecturer", name:"Dr. Sam Konaka",   email:"lecturer@wpu.ac.pg",  password:"lec123" },
];

const UNITS = [
  { code:"IS301", name:"Systems Analysis & Design",   dept:"IS", credits:3, lecturer:"L001", desc:"Foundational principles of systems analysis, requirements engineering, and design methodologies." },
  { code:"IS303", name:"Database Management Systems",  dept:"IS", credits:3, lecturer:"L001", desc:"Relational database design, SQL, normalisation, and database administration fundamentals." },
  { code:"IS410", name:"Enterprise Systems",           dept:"IS", credits:3, lecturer:"L001", desc:"ERP systems, enterprise architecture, integration patterns, and business process management." },
  { code:"CS201", name:"Data Structures & Algorithms", dept:"CS", credits:3, lecturer:"L002", desc:"Algorithm design, complexity analysis, trees, graphs, sorting, and searching algorithms." },
  { code:"CS305", name:"Computer Networks",            dept:"CS", credits:3, lecturer:"L002", desc:"Network protocols, TCP/IP, routing, switching, and network security fundamentals." },
  { code:"BU201", name:"Business Information Systems", dept:"BU", credits:3, lecturer:"L003", desc:"Information systems in business contexts, decision support, and strategic IT alignment." },
];

const OFFERINGS = [
  { id:1, unitCode:"IS301", semester:1, year:2025, staffID:"L001", maxEnrolment:30, enrolled:22, location:"Block A – Lab 3" },
  { id:2, unitCode:"IS303", semester:1, year:2025, staffID:"L001", maxEnrolment:30, enrolled:28, location:"Block A – Lab 1" },
  { id:3, unitCode:"IS410", semester:1, year:2025, staffID:"L001", maxEnrolment:25, enrolled:18, location:"Block B – Room 2" },
  { id:4, unitCode:"CS201", semester:1, year:2025, staffID:"L002", maxEnrolment:35, enrolled:30, location:"Block C – Lab 2" },
  { id:5, unitCode:"CS305", semester:1, year:2025, staffID:"L002", maxEnrolment:30, enrolled:15, location:"Block C – Lab 4" },
  { id:6, unitCode:"BU201", semester:1, year:2025, staffID:"L003", maxEnrolment:40, enrolled:35, location:"Block D – Room 1" },
];

const STUDENTS = [
  { id:"S001", firstName:"Clyde",   lastName:"Manus",  gender:"M", dob:"2002-05-14", email:"clyde@wpu.ac.pg",   contact:"70123456", address:"Port Moresby, NCD", status:"Active" },
  { id:"S002", firstName:"Martha",  lastName:"Kapi",   gender:"F", dob:"2001-09-20", email:"martha@wpu.ac.pg",  contact:"70234567", address:"Lae, Morobe",       status:"Active" },
  { id:"S003", firstName:"John",    lastName:"Toua",   gender:"M", dob:"2003-01-08", email:"john@wpu.ac.pg",    contact:"70345678", address:"Madang, Madang",    status:"Active" },
  { id:"S004", firstName:"Grace",   lastName:"Mondo",  gender:"F", dob:"2000-11-30", email:"grace@wpu.ac.pg",   contact:"70456789", address:"Goroka, EHP",       status:"Active" },
  { id:"S005", firstName:"Peter",   lastName:"Naroua", gender:"M", dob:"2002-07-17", email:"peter@wpu.ac.pg",   contact:"70567890", address:"Kokopo, ENB",       status:"Active" },
  { id:"S006", firstName:"Anna",    lastName:"Piri",   gender:"F", dob:"2001-03-25", email:"anna@wpu.ac.pg",    contact:"70678901", address:"Kimbe, WNBP",       status:"Inactive" },
];

const ENROLMENTS = [
  { id:1, studentID:"S001", offeringID:1, date:"2025-02-10", status:"Active", mark:82, grade:"HD" },
  { id:2, studentID:"S001", offeringID:2, date:"2025-02-10", status:"Active", mark:75, grade:"D"  },
  { id:3, studentID:"S001", offeringID:3, date:"2025-02-10", status:"Active", mark:68, grade:"C"  },
  { id:4, studentID:"S002", offeringID:1, date:"2025-02-11", status:"Active", mark:90, grade:"HD" },
  { id:5, studentID:"S002", offeringID:4, date:"2025-02-11", status:"Active", mark:55, grade:"P"  },
  { id:6, studentID:"S003", offeringID:2, date:"2025-02-12", status:"Active", mark:40, grade:"F"  },
  { id:7, studentID:"S003", offeringID:5, date:"2025-02-12", status:"Active", mark:72, grade:"D"  },
  { id:8, studentID:"S004", offeringID:3, date:"2025-02-13", status:"Active", mark:88, grade:"HD" },
  { id:9, studentID:"S004", offeringID:6, date:"2025-02-13", status:"Active", mark:93, grade:"HD" },
  { id:10,studentID:"S005", offeringID:1, date:"2025-02-14", status:"Active", mark:61, grade:"C"  },
];

const DORMITORIES = [
  { id:1, name:"Harmony Hall",    gender:"Mixed",  floors:3 },
  { id:2, name:"Pacific Lodge",   gender:"Male",   floors:2 },
  { id:3, name:"Sunrise Hostel",  gender:"Female", floors:2 },
];

const FLOORS = [
  { id:1, dormID:1, number:1, name:"Ground Floor" },
  { id:2, dormID:1, number:2, name:"First Floor"  },
  { id:3, dormID:1, number:3, name:"Second Floor" },
  { id:4, dormID:2, number:1, name:"Ground Floor" },
  { id:5, dormID:2, number:2, name:"First Floor"  },
  { id:6, dormID:3, number:1, name:"Ground Floor" },
  { id:7, dormID:3, number:2, name:"First Floor"  },
];

const ROOMS = [
  { id:1, floorID:1, number:"101", capacity:2, type:"Standard", status:"Occupied" },
  { id:2, floorID:1, number:"102", capacity:2, type:"Standard", status:"Available" },
  { id:3, floorID:1, number:"103", capacity:1, type:"Single",   status:"Available" },
  { id:4, floorID:2, number:"201", capacity:2, type:"Standard", status:"Available" },
  { id:5, floorID:2, number:"202", capacity:2, type:"Standard", status:"Occupied"  },
  { id:6, floorID:3, number:"301", capacity:1, type:"Single",   status:"Available" },
  { id:7, floorID:4, number:"101", capacity:3, type:"Triple",   status:"Available" },
  { id:8, floorID:5, number:"201", capacity:2, type:"Standard", status:"Available" },
  { id:9, floorID:6, number:"101", capacity:2, type:"Standard", status:"Occupied"  },
  { id:10,floorID:7, number:"201", capacity:2, type:"Standard", status:"Available" },
];

const ALLOCATIONS = [
  { id:1, roomID:1, studentID:"S001", startDate:"2025-01-15", endDate:"2025-11-30", semester:1, year:2025, status:"Active" },
  { id:2, roomID:5, studentID:"S002", startDate:"2025-01-15", endDate:"2025-11-30", semester:1, year:2025, status:"Active" },
  { id:3, roomID:9, studentID:"S004", startDate:"2025-01-15", endDate:"2025-11-30", semester:1, year:2025, status:"Active" },
];

// GPA helpers
const GRADE_POINTS = { HD:4.0, D:3.5, C:3.0, P:2.0, F:0.0 };
function calcGPA(studentID, enrolments) {
  const e = enrolments.filter(x => x.studentID === studentID && x.grade);
  if (!e.length) return 0;
  const pts = e.reduce((s, x) => s + (GRADE_POINTS[x.grade] || 0), 0);
  return (pts / e.length).toFixed(2);
}

// ── SHARED UI PRIMITIVES ──────────────────────────────────────────────────────
const S = {
  card: {
    background: T.bg2,
    border: `1px solid ${T.border}`,
    borderRadius: 12,
    padding: "24px",
    position: "relative",
    overflow: "hidden",
  },
  btn: (variant="gold", size="md") => ({
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: size === "sm" ? "7px 16px" : size === "lg" ? "13px 32px" : "10px 22px",
    borderRadius: 8,
    border: "none",
    fontSize: size === "sm" ? 12 : size === "lg" ? 15 : 13,
    fontWeight: 600,
    fontFamily: "'DM Sans', sans-serif",
    letterSpacing: "0.02em",
    cursor: "pointer",
    transition: "all 0.2s ease",
    ...(variant === "gold" ? {
      background: `linear-gradient(135deg, ${T.goldLight} 0%, ${T.gold} 100%)`,
      color: "#06091A",
      boxShadow: `0 4px 20px rgba(200,148,26,0.35)`,
    } : variant === "outline" ? {
      background: "transparent",
      border: `1px solid ${T.border}`,
      color: T.textMid,
    } : variant === "ghost" ? {
      background: "transparent",
      color: T.textMid,
    } : variant === "danger" ? {
      background: "rgba(239,68,68,0.15)",
      border: "1px solid rgba(239,68,68,0.3)",
      color: "#EF4444",
    } : {}),
  }),
  input: {
    width: "100%",
    background: T.bg3,
    border: `1px solid ${T.borderSub}`,
    borderRadius: 8,
    padding: "10px 14px",
    color: T.text,
    fontSize: 14,
    outline: "none",
    transition: "border-color 0.2s",
    fontFamily: "'DM Sans', sans-serif",
  },
  label: {
    display: "block",
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: T.textDim,
    marginBottom: 6,
  },
  badge: (color) => ({
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    padding: "3px 10px",
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: "0.04em",
    ...(color === "gold"    ? { background:"rgba(200,148,26,0.15)", color:T.gold,    border:`1px solid rgba(200,148,26,0.3)` } :
        color === "green"   ? { background:"rgba(34,197,94,0.12)",  color:"#22C55E", border:`1px solid rgba(34,197,94,0.25)` } :
        color === "red"     ? { background:"rgba(239,68,68,0.12)",  color:"#EF4444", border:`1px solid rgba(239,68,68,0.25)` } :
        color === "blue"    ? { background:"rgba(46,84,204,0.15)",  color:"#6B9FFF", border:`1px solid rgba(46,84,204,0.3)` } :
        color === "purple"  ? { background:"rgba(139,92,246,0.12)", color:"#A78BFA", border:`1px solid rgba(139,92,246,0.25)` } :
                              { background:T.bg3,                   color:T.textMid, border:`1px solid ${T.borderSub}` }),
  }),
};

// ── STATEFUL BADGE HELPERS ────────────────────────────────────────────────────
const GradeBadge = ({ grade }) => {
  const c = grade==="HD"?"gold": grade==="D"?"gold": grade==="C"?"blue": grade==="P"?"green": "red";
  return <span style={S.badge(c)}>{grade}</span>;
};
const StatusBadge = ({ status }) => {
  const c = status==="Active"?"green": status==="Available"?"green": status==="Occupied"?"gold": "red";
  return <span style={S.badge(c)}>{status}</span>;
};

// ── TOAST NOTIFICATION ────────────────────────────────────────────────────────
function Toast({ msg, type="success", onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 3200); return ()=>clearTimeout(t); }, []);
  const icons = { success:"✓", error:"✕", info:"i" };
  const colors = { success:T.success, error:T.danger, info:T.navyLight };
  return (
    <div style={{
      position:"fixed", top:24, right:24, zIndex:9999,
      background: T.bg3, border:`1px solid ${colors[type]}40`,
      borderLeft:`3px solid ${colors[type]}`,
      borderRadius:10, padding:"14px 20px", minWidth:280,
      display:"flex", alignItems:"center", gap:12,
      animation:"notif 0.3s cubic-bezier(0.22,1,0.36,1) both",
      boxShadow:`0 8px 32px rgba(0,0,0,0.5)`,
    }}>
      <span style={{
        width:24, height:24, borderRadius:"50%",
        background:`${colors[type]}20`, display:"flex",
        alignItems:"center", justifyContent:"center",
        color:colors[type], fontSize:12, fontWeight:700, flexShrink:0,
      }}>{icons[type]}</span>
      <span style={{color:T.text, fontSize:13, flex:1}}>{msg}</span>
      <button onClick={onClose} style={{background:"none",border:"none",color:T.textDim,fontSize:16,cursor:"pointer",padding:0}}>×</button>
    </div>
  );
}

// ── STAT CARD ─────────────────────────────────────────────────────────────────
function StatCard({ label, value, sub, icon, accent, delay=0 }) {
  return (
    <div style={{
      ...S.card, animation:`fadeUp 0.4s ${delay}s cubic-bezier(0.22,1,0.36,1) both`,
      display:"flex", flexDirection:"column", gap:12,
    }}>
      <div style={{
        position:"absolute", inset:0, borderRadius:12, pointerEvents:"none",
        background:`radial-gradient(ellipse at top right, ${accent || T.goldGlow} 0%, transparent 70%)`,
      }}/>
      <div style={{display:"flex", alignItems:"center", justifyContent:"space-between"}}>
        <span style={{fontSize:11,fontWeight:600,letterSpacing:"0.08em",textTransform:"uppercase",color:T.textDim}}>{label}</span>
        <span style={{fontSize:20}}>{icon}</span>
      </div>
      <div style={{fontSize:36, fontWeight:700, fontFamily:"'Playfair Display',serif", color:T.text, lineHeight:1}}>{value}</div>
      {sub && <div style={{fontSize:12,color:T.textDim}}>{sub}</div>}
    </div>
  );
}

// ── SECTION HEADER ────────────────────────────────────────────────────────────
function SectionHeader({ title, subtitle, action }) {
  return (
    <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:28,animation:"fadeUp 0.35s ease both"}}>
      <div>
        <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:26,fontWeight:700,color:T.text,lineHeight:1.2,marginBottom:6}}>{title}</h1>
        {subtitle && <p style={{fontSize:13,color:T.textDim}}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ── DATA TABLE ────────────────────────────────────────────────────────────────
function DataTable({ cols, rows, emptyMsg="No records found." }) {
  return (
    <div style={{overflowX:"auto"}}>
      <table>
        <thead>
          <tr style={{borderBottom:`1px solid ${T.border}`}}>
            {cols.map((c,i) => (
              <th key={i} style={{
                padding:"10px 16px", textAlign:"left",
                fontSize:10, fontWeight:700, letterSpacing:"0.1em",
                textTransform:"uppercase", color:T.textDim,
                whiteSpace:"nowrap",
              }}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td colSpan={cols.length} style={{padding:"32px 16px",textAlign:"center",color:T.textDim,fontSize:13}}>
              {emptyMsg}
            </td></tr>
          ) : rows.map((r, i) => (
            <tr key={i} style={{
              borderBottom:`1px solid ${T.borderSub}`,
              transition:"background 0.15s",
            }}
              onMouseEnter={e=>e.currentTarget.style.background=T.bg4}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}
            >
              {r.map((cell, j) => (
                <td key={j} style={{padding:"13px 16px",fontSize:13,color:T.text,verticalAlign:"middle"}}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── FORM FIELD ────────────────────────────────────────────────────────────────
function Field({ label, children }) {
  return (
    <div style={{marginBottom:16}}>
      <label style={S.label}>{label}</label>
      {children}
    </div>
  );
}

function Input({ value, onChange, type="text", placeholder="" }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type={type} value={value} onChange={e=>onChange(e.target.value)}
      placeholder={placeholder}
      style={{...S.input, borderColor: focused ? T.gold : T.borderSub}}
      onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}
    />
  );
}

function Select({ value, onChange, children }) {
  return (
    <select value={value} onChange={e=>onChange(e.target.value)} style={{
      ...S.input, appearance:"none",
      backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%235A6B96' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
      backgroundRepeat:"no-repeat", backgroundPosition:"right 12px center",
      cursor:"pointer",
    }}>
      {children}
    </select>
  );
}

// ── LOGIN PAGE ─────────────────────────────────────────────────────────────────
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (!email || !password) { setError("All fields are required."); return; }
    setLoading(true);
    setTimeout(() => {
      const user = USERS.find(u => u.email === email && u.password === password);
      if (user) { onLogin(user); }
      else { setError("Invalid email or password."); setLoading(false); }
    }, 700);
  };

  const demo = (u) => { setEmail(u.email); setPassword(u.password); };

  return (
    <div style={{
      minHeight:"100vh", background:T.bg0,
      display:"flex", alignItems:"center", justifyContent:"center",
      position:"relative", overflow:"hidden", padding:24,
    }}>
      {/* Decorative bg */}
      <div style={{position:"absolute",inset:0,background:`
        radial-gradient(ellipse 60% 50% at 20% 30%, rgba(200,148,26,0.08) 0%, transparent 70%),
        radial-gradient(ellipse 40% 60% at 80% 70%, rgba(27,58,158,0.1) 0%, transparent 70%)
      `}}/>
      <div style={{position:"absolute",top:0,left:0,right:0,height:1,background:`linear-gradient(90deg,transparent,${T.gold},transparent)`}}/>

      {/* Geometric lines */}
      {[...Array(5)].map((_,i) => (
        <div key={i} style={{
          position:"absolute", top:"50%", left:"50%",
          width:`${300+i*140}px`, height:`${300+i*140}px`,
          border:`1px solid rgba(200,148,26,${0.04-i*0.006})`,
          borderRadius:"50%", transform:"translate(-50%,-50%)",
          pointerEvents:"none",
        }}/>
      ))}

      <div style={{width:"100%",maxWidth:420,animation:"fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) both"}}>
        {/* Logo area */}
        <div style={{textAlign:"center",marginBottom:40}}>
          <div style={{
            width:72,height:72,borderRadius:16,margin:"0 auto 16px",
            background:`linear-gradient(135deg,${T.gold},${T.goldDim})`,
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:28,fontWeight:900,fontFamily:"'Playfair Display',serif",
            color:"#04091A", boxShadow:`0 8px 32px rgba(200,148,26,0.4)`,
            animation:"pulseGold 3s ease infinite",
          }}>W</div>
          <h1 style={{
            fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,
            color:T.text,marginBottom:4,
          }}>Western Pacific University</h1>
          <p style={{fontSize:12,color:T.textDim,letterSpacing:"0.12em",textTransform:"uppercase",fontWeight:500}}>Enterprise Information System</p>
        </div>

        {/* Card */}
        <div style={{
          ...S.card, padding:32,
          boxShadow:`0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px ${T.border}`,
        }}>
          <div style={{position:"absolute",inset:0,borderRadius:12,background:`radial-gradient(ellipse at top,${T.goldGlow},transparent 70%)`,pointerEvents:"none"}}/>

          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,color:T.text,marginBottom:4}}>Sign In</h2>
          <p style={{fontSize:12,color:T.textDim,marginBottom:24}}>Access your WPU portal with your university credentials.</p>

          {error && (
            <div style={{background:"rgba(239,68,68,0.1)",border:"1px solid rgba(239,68,68,0.25)",borderRadius:8,padding:"10px 14px",marginBottom:16,fontSize:13,color:"#EF4444"}}>
              {error}
            </div>
          )}

          <Field label="Email Address">
            <Input value={email} onChange={setEmail} type="email" placeholder="you@wpu.ac.pg"/>
          </Field>
          <Field label="Password">
            <Input value={password} onChange={setPassword} type="password" placeholder="••••••••"/>
          </Field>

          <button
            onClick={handleSubmit}
            style={{
              ...S.btn("gold","lg"), width:"100%", justifyContent:"center",
              marginTop:8, fontSize:14, letterSpacing:"0.04em",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? <span style={{display:"inline-block",width:14,height:14,border:`2px solid #04091A`,borderTopColor:"transparent",borderRadius:"50%",animation:"spin 0.7s linear infinite"}}></span> : null}
            {loading ? "Authenticating..." : "Sign In to Portal"}
          </button>

          {/* Demo accounts */}
          <div style={{marginTop:28,paddingTop:20,borderTop:`1px solid ${T.borderSub}`}}>
            <p style={{fontSize:10,fontWeight:700,letterSpacing:"0.12em",textTransform:"uppercase",color:T.textDim,marginBottom:10}}>Quick Access — Demo Accounts</p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
              {USERS.map(u => (
                <button key={u.id} onClick={()=>demo(u)} style={{
                  ...S.btn("outline","sm"),
                  width:"100%", justifyContent:"center", fontSize:11,
                  padding:"7px 10px", flexDirection:"column", gap:1, height:"auto",
                }}>
                  <span style={{color:T.gold,fontWeight:700,fontSize:10,textTransform:"capitalize"}}>{u.role}</span>
                  <span style={{color:T.textMid,fontSize:10}}>{u.name.split(" ")[0]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <p style={{textAlign:"center",fontSize:11,color:T.textDim,marginTop:20}}>
          <span style={{color:T.gold}}>Pro Deo et Patria</span> — For God and Country
        </p>
      </div>
    </div>
  );
}

// ── SIDEBAR ───────────────────────────────────────────────────────────────────
const NAV_ITEMS = {
  student:   [
    { key:"s-dash",      icon:"⊞", label:"Dashboard"    },
    { key:"s-catalogue", icon:"◈", label:"Unit Catalogue" },
    { key:"s-enrolment", icon:"✦", label:"My Enrolments" },
    { key:"s-profile",   icon:"◎", label:"My Profile"    },
    { key:"s-transcript",icon:"≡", label:"Transcript"    },
  ],
  registrar: [
    { key:"r-dash",      icon:"⊞", label:"Dashboard"    },
    { key:"r-students",  icon:"◈", label:"Student Records" },
    { key:"r-add",       icon:"✦", label:"Add Student"  },
    { key:"r-hecas",     icon:"★", label:"HECAS Eligibility" },
  ],
  services:  [
    { key:"d-dash",      icon:"⊞", label:"Dashboard"    },
    { key:"d-rooms",     icon:"◈", label:"Room Directory" },
    { key:"d-allocate",  icon:"✦", label:"Allocate Room" },
    { key:"d-occupancy", icon:"≡", label:"Occupancy Report" },
  ],
  lecturer:  [
    { key:"l-dash",      icon:"⊞", label:"Dashboard"    },
    { key:"l-units",     icon:"◈", label:"My Units"     },
    { key:"l-students",  icon:"≡", label:"Student Lists" },
  ],
};

function Sidebar({ user, currentPage, onNav, onLogout }) {
  const items = NAV_ITEMS[user.role] || [];
  const roleLabels = { student:"Student", registrar:"Registrar", services:"Student Services", lecturer:"Lecturer" };
  const roleColors = { student:T.gold, registrar:"#A78BFA", services:"#22C55E", lecturer:"#60A5FA" };
  const rc = roleColors[user.role];

  return (
    <div style={{
      width:220, minHeight:"100vh", background:T.bg0,
      borderRight:`1px solid ${T.border}`, display:"flex",
      flexDirection:"column", flexShrink:0,
      position:"sticky", top:0, height:"100vh",
      animation:"slideIn 0.4s cubic-bezier(0.22,1,0.36,1) both",
    }}>
      {/* Brand */}
      <div style={{padding:"24px 20px",borderBottom:`1px solid ${T.borderSub}`}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
          <div style={{
            width:36,height:36,borderRadius:10,flexShrink:0,
            background:`linear-gradient(135deg,${T.gold},${T.goldDim})`,
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:16,fontWeight:900,color:"#04091A",
            fontFamily:"'Playfair Display',serif",
          }}>W</div>
          <div>
            <div style={{fontSize:11,fontWeight:700,color:T.text,letterSpacing:"0.01em",lineHeight:1.2}}>WPU</div>
            <div style={{fontSize:9,color:T.textDim,letterSpacing:"0.06em",textTransform:"uppercase"}}>Enterprise IS</div>
          </div>
        </div>

        {/* User pill */}
        <div style={{
          background:T.bg2, borderRadius:10, padding:"10px 12px",
          border:`1px solid ${T.borderSub}`,
        }}>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <div style={{
              width:28,height:28,borderRadius:"50%",flexShrink:0,
              background:`${rc}20`,border:`1px solid ${rc}40`,
              display:"flex",alignItems:"center",justifyContent:"center",
              fontSize:12,fontWeight:700,color:rc,
            }}>{user.name[0]}</div>
            <div style={{minWidth:0}}>
              <div style={{fontSize:12,fontWeight:600,color:T.text,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{user.name.split(" ")[0]}</div>
              <div style={{fontSize:10,color:rc,fontWeight:600}}>{roleLabels[user.role]}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{flex:1,padding:"16px 12px",overflowY:"auto"}}>
        <div style={{fontSize:9,fontWeight:700,letterSpacing:"0.12em",textTransform:"uppercase",color:T.textDim,padding:"0 8px",marginBottom:8}}>Navigation</div>
        {items.map(item => {
          const active = currentPage === item.key;
          return (
            <button key={item.key} onClick={()=>onNav(item.key)} style={{
              width:"100%", display:"flex", alignItems:"center", gap:10,
              padding:"10px 12px", borderRadius:8, border:"none",
              background: active ? `${T.gold}15` : "transparent",
              color: active ? T.gold : T.textMid,
              fontSize:13, fontWeight: active ? 600 : 400,
              cursor:"pointer", transition:"all 0.15s", textAlign:"left",
              position:"relative", marginBottom:2,
              borderLeft: active ? `2px solid ${T.gold}` : "2px solid transparent",
            }}>
              <span style={{fontSize:14,opacity:active?1:0.7}}>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div style={{padding:"12px",borderTop:`1px solid ${T.borderSub}`}}>
        <button onClick={onLogout} style={{
          ...S.btn("outline","sm"), width:"100%", justifyContent:"center",
          fontSize:12, color:T.textDim,
        }}>
          ⎋ Sign Out
        </button>
      </div>
    </div>
  );
}

// ── TOP BAR ───────────────────────────────────────────────────────────────────
function TopBar({ title, sub }) {
  const now = new Date().toLocaleDateString("en-PG",{weekday:"long",year:"numeric",month:"long",day:"numeric"});
  return (
    <div style={{
      padding:"16px 32px", borderBottom:`1px solid ${T.borderSub}`,
      display:"flex", alignItems:"center", justifyContent:"space-between",
      background:T.bg1, flexShrink:0,
    }}>
      <div>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:T.text,lineHeight:1.2}}>{title}</h2>
        {sub && <p style={{fontSize:11,color:T.textDim,marginTop:2}}>{sub}</p>}
      </div>
      <div style={{display:"flex",alignItems:"center",gap:20}}>
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:10,color:T.textDim,letterSpacing:"0.06em",textTransform:"uppercase"}}>Semester 1, 2025</div>
          <div style={{fontSize:11,color:T.textMid}}>{now}</div>
        </div>
        <div style={{
          width:8,height:8,borderRadius:"50%",background:T.success,
          boxShadow:`0 0 6px ${T.success}`,animation:"pulseGold 2s ease infinite",
        }}/>
      </div>
    </div>
  );
}

// ─── STUDENT PAGES ─────────────────────────────────────────────────────────────
function StudentDashboard({ user, enrolments }) {
  const myE = enrolments.filter(e=>e.studentID===user.id);
  const gpa = calcGPA(user.id, enrolments);
  const HECAS = parseFloat(gpa) >= 2.5;

  return (
    <div style={{padding:32}}>
      <SectionHeader
        title={`Welcome back, ${user.name.split(" ")[0]}.`}
        subtitle="Your academic overview for Semester 1, 2025."
      />

      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:28}}>
        <StatCard label="Current GPA" value={gpa} sub="Cumulative" icon="◈" delay={0}/>
        <StatCard label="Units Enrolled" value={myE.length} sub={`of 4 maximum`} icon="✦" delay={0.05}/>
        <StatCard label="HECAS Status" value={HECAS?"Eligible":"Pending"} sub="GPA ≥ 2.5 required" icon="★" accent={HECAS?"rgba(34,197,94,0.12)":T.goldGlow} delay={0.1}/>
        <StatCard label="Student ID" value={user.id} sub="Academic Year 2025" icon="◎" delay={0.15}/>
      </div>

      {/* Current Enrolments */}
      <div style={{...S.card, animation:"fadeUp 0.45s 0.2s ease both"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
          <div>
            <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:T.text}}>Current Enrolments</h3>
            <p style={{fontSize:12,color:T.textDim,marginTop:2}}>Semester 1, 2025</p>
          </div>
          <span style={S.badge(myE.length>=4?"red":"green")}>{myE.length}/4 Units</span>
        </div>
        <DataTable
          cols={["Unit Code","Unit Name","Offering ID","Enrolled","Status","Mark","Grade"]}
          rows={myE.map(e=>{
            const off = OFFERINGS.find(o=>o.id===e.offeringID)||{};
            const unit = UNITS.find(u=>u.code===off.unitCode)||{};
            return [
              <span style={{fontFamily:"'DM Mono',monospace",color:T.gold,fontSize:12}}>{unit.code}</span>,
              unit.name,
              `#${e.offeringID}`,
              e.date,
              <StatusBadge status={e.status}/>,
              e.mark ?? <span style={{color:T.textDim,fontSize:12}}>—</span>,
              e.grade ? <GradeBadge grade={e.grade}/> : <span style={{color:T.textDim}}>—</span>,
            ];
          })}
          emptyMsg="You have no active enrolments."
        />
      </div>
    </div>
  );
}

function UnitCatalogue({ user, enrolments, setEnrolments, notify }) {
  const myE = enrolments.filter(e=>e.studentID===user.id);
  const [filter, setFilter] = useState("");

  const enrol = (offeringID) => {
    if (myE.length >= 4) { notify("Maximum 4 units per semester reached.","error"); return; }
    if (myE.find(e=>e.offeringID===offeringID)) { notify("Already enrolled in this unit.","error"); return; }
    const newE = {
      id: enrolments.length+1, studentID:user.id, offeringID,
      date: new Date().toISOString().split("T")[0], status:"Active", mark:null, grade:null,
    };
    setEnrolments([...enrolments, newE]);
    notify("Successfully enrolled in unit offering!");
  };

  const filtered = OFFERINGS.filter(o=>{
    const u = UNITS.find(x=>x.code===o.unitCode)||{};
    return (u.name||"").toLowerCase().includes(filter.toLowerCase())
      || (u.code||"").toLowerCase().includes(filter.toLowerCase());
  });

  return (
    <div style={{padding:32}}>
      <SectionHeader title="Unit Catalogue" subtitle="Browse available unit offerings for Semester 1, 2025."/>

      <div style={{marginBottom:20,display:"flex",gap:12,alignItems:"center"}}>
        <div style={{flex:1}}>
          <Input value={filter} onChange={setFilter} placeholder="Search by unit name or code…"/>
        </div>
        <span style={S.badge("blue")}>{filtered.length} offerings</span>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))",gap:16}}>
        {filtered.map((off,i) => {
          const unit = UNITS.find(u=>u.code===off.unitCode)||{};
          const enrolled = !!myE.find(e=>e.offeringID===off.id);
          const full = off.enrolled >= off.maxEnrolment;
          const pct = Math.round(off.enrolled/off.maxEnrolment*100);
          return (
            <div key={off.id} style={{
              ...S.card, animation:`fadeUp 0.4s ${i*0.05}s ease both`,
              display:"flex",flexDirection:"column",gap:14,
            }}>
              <div style={{position:"absolute",inset:0,borderRadius:12,background:`radial-gradient(ellipse at top right,${T.goldGlow},transparent)`,pointerEvents:"none"}}/>
              <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8}}>
                <div>
                  <div style={{fontFamily:"'DM Mono',monospace",fontSize:11,color:T.gold,fontWeight:500,marginBottom:4}}>{unit.code}</div>
                  <div style={{fontSize:15,fontWeight:700,color:T.text,fontFamily:"'Playfair Display',serif"}}>{unit.name}</div>
                </div>
                <span style={S.badge(enrolled?"gold":full?"red":"green")}>
                  {enrolled?"Enrolled":full?"Full":"Open"}
                </span>
              </div>

              <p style={{fontSize:12,color:T.textDim,lineHeight:1.6}}>{unit.desc}</p>

              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                {[
                  ["Semester", `${off.semester} / ${off.year}`],
                  ["Credits", `${unit.credits} credits`],
                  ["Location", off.location],
                  ["Capacity", `${off.enrolled} / ${off.maxEnrolment}`],
                ].map(([k,v]) => (
                  <div key={k} style={{background:T.bg3,borderRadius:6,padding:"8px 10px"}}>
                    <div style={{fontSize:9,color:T.textDim,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:2}}>{k}</div>
                    <div style={{fontSize:12,color:T.text,fontWeight:500}}>{v}</div>
                  </div>
                ))}
              </div>

              {/* Capacity bar */}
              <div>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{fontSize:10,color:T.textDim}}>Capacity</span>
                  <span style={{fontSize:10,color:pct>85?T.danger:T.gold}}>{pct}%</span>
                </div>
                <div style={{height:4,background:T.bg3,borderRadius:2}}>
                  <div style={{width:`${pct}%`,height:"100%",borderRadius:2,background:pct>85?T.danger:T.gold,transition:"width 0.5s ease"}}/>
                </div>
              </div>

              <button
                onClick={()=>enrol(off.id)}
                disabled={enrolled||full}
                style={{
                  ...S.btn(enrolled||full?"outline":"gold","sm"),
                  opacity:enrolled||full?0.5:1,
                  cursor:enrolled||full?"not-allowed":"pointer",
                  alignSelf:"flex-start",
                }}
              >
                {enrolled?"✓ Enrolled":full?"Unit Full":"Enrol Now"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MyEnrolments({ user, enrolments, setEnrolments, notify }) {
  const myE = enrolments.filter(e=>e.studentID===user.id);

  const unenrol = (id) => {
    setEnrolments(enrolments.map(e=>e.id===id?{...e,status:"Unenrolled"}:e));
    notify("Successfully unenrolled from unit.");
  };

  return (
    <div style={{padding:32}}>
      <SectionHeader
        title="My Enrolments"
        subtitle="Manage your unit enrolments for the current semester."
        action={<span style={S.badge(myE.filter(e=>e.status==="Active").length>=4?"red":"green")}>{myE.filter(e=>e.status==="Active").length}/4 Active</span>}
      />
      <div style={{...S.card}}>
        <DataTable
          cols={["Offering","Unit Code","Unit Name","Semester","Date","Status","Action"]}
          rows={myE.map(e=>{
            const off = OFFERINGS.find(o=>o.id===e.offeringID)||{};
            const unit = UNITS.find(u=>u.code===off.unitCode)||{};
            return [
              `#${e.offeringID}`,
              <span style={{fontFamily:"'DM Mono',monospace",color:T.gold,fontSize:12}}>{unit.code}</span>,
              unit.name,
              `S${off.semester} ${off.year}`,
              e.date,
              <StatusBadge status={e.status}/>,
              e.status==="Active"
                ? <button onClick={()=>unenrol(e.id)} style={{...S.btn("danger","sm")}}>Unenrol</button>
                : <span style={{fontSize:12,color:T.textDim}}>Inactive</span>,
            ];
          })}
          emptyMsg="No enrolments found."
        />
      </div>
    </div>
  );
}

function StudentProfile({ user }) {
  const stu = STUDENTS.find(s=>s.id===user.id)||{};
  return (
    <div style={{padding:32}}>
      <SectionHeader title="My Profile" subtitle="Your registered details with Western Pacific University."/>
      <div style={{display:"grid",gridTemplateColumns:"280px 1fr",gap:20}}>
        {/* Avatar card */}
        <div style={{...S.card, display:"flex",flexDirection:"column",alignItems:"center",gap:16,padding:32,textAlign:"center"}}>
          <div style={{
            width:80,height:80,borderRadius:"50%",
            background:`linear-gradient(135deg,${T.gold},${T.goldDim})`,
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:32,fontWeight:900,color:"#04091A",
            fontFamily:"'Playfair Display',serif",
            boxShadow:`0 8px 32px rgba(200,148,26,0.35)`,
          }}>{(stu.firstName||"?")[0]}</div>
          <div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,color:T.text}}>{stu.firstName} {stu.lastName}</div>
            <div style={{fontSize:12,color:T.gold,fontWeight:600,marginTop:2}}>{user.id}</div>
          </div>
          <StatusBadge status={stu.status||"Active"}/>
          <div style={{fontSize:11,color:T.textDim,fontStyle:"italic"}}>Pro Deo et Patria</div>
        </div>

        {/* Details */}
        <div style={{...S.card}}>
          <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:T.text,marginBottom:20}}>Personal Information</h3>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
            {[
              ["First Name",   stu.firstName],
              ["Last Name",    stu.lastName],
              ["Gender",       stu.gender==="M"?"Male":"Female"],
              ["Date of Birth",stu.dob],
              ["Email",        stu.email],
              ["Contact",      stu.contact],
              ["Address",      stu.address],
              ["Status",       stu.status],
            ].map(([k,v])=>(
              <div key={k} style={{background:T.bg3,borderRadius:8,padding:"12px 14px"}}>
                <div style={{fontSize:10,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",color:T.textDim,marginBottom:4}}>{k}</div>
                <div style={{fontSize:13,color:T.text,fontWeight:500}}>{v||"—"}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Transcript({ user, enrolments }) {
  const myE = enrolments.filter(e=>e.studentID===user.id && e.mark!==null);
  const gpa = calcGPA(user.id, enrolments);
  const standing = parseFloat(gpa)>=3.0?"Good Standing":parseFloat(gpa)>=2.0?"Satisfactory":"Probation";
  const standingColor = parseFloat(gpa)>=3.0?T.success:parseFloat(gpa)>=2.0?T.warn:T.danger;

  return (
    <div style={{padding:32}}>
      <SectionHeader
        title="Academic Transcript"
        subtitle="Official academic record — Western Pacific University."
        action={<button style={S.btn("outline","sm")}>⬇ Export PDF</button>}
      />

      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:24}}>
        <StatCard label="Cumulative GPA" value={gpa} sub="Scale: 0.0 – 4.0" icon="◈"/>
        <StatCard label="Academic Standing" value={standing} sub={`GPA ${gpa}`} icon="★" accent={`${standingColor}18`}/>
        <StatCard label="Units Completed" value={myE.length} sub="With recorded grades" icon="✦"/>
      </div>

      <div style={{...S.card}}>
        <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:20}}>
          <div style={{flex:1}}>
            <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:T.text}}>Grade History</h3>
            <p style={{fontSize:12,color:T.textDim,marginTop:2}}>All completed unit offerings</p>
          </div>
          <div style={{padding:"4px 14px",borderRadius:6,background:`${standingColor}15`,border:`1px solid ${standingColor}40`}}>
            <span style={{fontSize:12,fontWeight:600,color:standingColor}}>{standing}</span>
          </div>
        </div>
        <DataTable
          cols={["Unit Code","Unit Name","Semester","Year","Mark","Grade","GPA Points"]}
          rows={myE.map(e=>{
            const off = OFFERINGS.find(o=>o.id===e.offeringID)||{};
            const unit = UNITS.find(u=>u.code===off.unitCode)||{};
            return [
              <span style={{fontFamily:"'DM Mono',monospace",color:T.gold,fontSize:12}}>{unit.code}</span>,
              unit.name,
              `Semester ${off.semester}`,
              off.year,
              <span style={{fontWeight:600}}>{e.mark}%</span>,
              <GradeBadge grade={e.grade}/>,
              <span style={{fontFamily:"'DM Mono',monospace",color:GRADE_POINTS[e.grade]>=3?"#22C55E":GRADE_POINTS[e.grade]>=2?"#F59E0B":"#EF4444"}}>
                {GRADE_POINTS[e.grade]?.toFixed(1)}
              </span>,
            ];
          })}
          emptyMsg="No graded enrolments found."
        />
        {myE.length>0 && (
          <div style={{marginTop:16,paddingTop:16,borderTop:`1px solid ${T.borderSub}`,display:"flex",justifyContent:"flex-end",alignItems:"center",gap:8}}>
            <span style={{fontSize:13,color:T.textMid}}>Cumulative GPA</span>
            <span style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:T.gold}}>{gpa}</span>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── REGISTRAR PAGES ──────────────────────────────────────────────────────────
function RegistrarDashboard({ students, enrolments }) {
  const active = students.filter(s=>s.status==="Active").length;
  const hecas = students.filter(s=>parseFloat(calcGPA(s.id,enrolments))>=2.5).length;
  const totalE = enrolments.filter(e=>e.status==="Active").length;

  return (
    <div style={{padding:32}}>
      <SectionHeader title="Registrar Dashboard" subtitle="Student records management overview — Semester 1, 2025."/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:28}}>
        <StatCard label="Total Students" value={students.length} sub="Registered this year" icon="◎" delay={0}/>
        <StatCard label="Active Students" value={active} sub="Currently enrolled" icon="✦" delay={0.05}/>
        <StatCard label="HECAS Eligible" value={hecas} sub="GPA ≥ 2.5" icon="★" accent="rgba(34,197,94,0.12)" delay={0.1}/>
        <StatCard label="Active Enrolments" value={totalE} sub="Across all units" icon="◈" delay={0.15}/>
      </div>
      <div style={{...S.card}}>
        <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:T.text,marginBottom:16}}>Recent Students</h3>
        <DataTable
          cols={["ID","Name","Email","Contact","Status","GPA"]}
          rows={students.slice(0,5).map(s=>[
            <span style={{fontFamily:"'DM Mono',monospace",color:T.gold,fontSize:12}}>{s.id}</span>,
            `${s.firstName} ${s.lastName}`,
            s.email,
            s.contact,
            <StatusBadge status={s.status}/>,
            <span style={{fontWeight:600,color:parseFloat(calcGPA(s.id,enrolments))>=2.5?T.success:T.textMid}}>{calcGPA(s.id,enrolments)}</span>,
          ])}
        />
      </div>
    </div>
  );
}

function StudentRecords({ students, enrolments }) {
  const [search, setSearch] = useState("");
  const filtered = students.filter(s=>
    `${s.firstName} ${s.lastName}`.toLowerCase().includes(search.toLowerCase())
    || s.id.toLowerCase().includes(search.toLowerCase())
    || s.email.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div style={{padding:32}}>
      <SectionHeader title="Student Records" subtitle="Complete student registry — Western Pacific University."/>
      <div style={{marginBottom:16,display:"flex",gap:12}}>
        <div style={{flex:1}}><Input value={search} onChange={setSearch} placeholder="Search by name, ID, or email…"/></div>
        <span style={{...S.badge("blue"),alignSelf:"center"}}>{filtered.length} results</span>
      </div>
      <div style={{...S.card}}>
        <DataTable
          cols={["Student ID","Name","Gender","Email","Contact","Address","Status","GPA"]}
          rows={filtered.map(s=>[
            <span style={{fontFamily:"'DM Mono',monospace",color:T.gold,fontSize:12}}>{s.id}</span>,
            <strong>{s.firstName} {s.lastName}</strong>,
            s.gender==="M"?"Male":"Female",
            s.email,
            s.contact,
            s.address,
            <StatusBadge status={s.status}/>,
            <span style={{fontWeight:600,color:parseFloat(calcGPA(s.id,enrolments))>=2.5?T.success:T.textMid}}>{calcGPA(s.id,enrolments)}</span>,
          ])}
        />
      </div>
    </div>
  );
}

function AddStudent({ students, setStudents, notify }) {
  const [form, setForm] = useState({ firstName:"",lastName:"",gender:"M",dob:"",email:"",contact:"",address:"",status:"Active" });
  const set = (k)=>(v)=>setForm(f=>({...f,[k]:v}));

  const submit = ()=>{
    if (!form.firstName||!form.lastName||!form.email||!form.dob) { notify("Please fill all required fields.","error"); return; }
    const id = `S${String(students.length+1).padStart(3,"0")}`;
    const pw = Math.random().toString(36).slice(-8);
    setStudents([...students,{...form,id,password:pw}]);
    notify(`Student ${id} created. Temporary password: ${pw}`);
    setForm({firstName:"",lastName:"",gender:"M",dob:"",email:"",contact:"",address:"",status:"Active"});
  };

  return (
    <div style={{padding:32}}>
      <SectionHeader title="Add New Student" subtitle="Create a new student account in the WPU-EIS."/>
      <div style={{...S.card,maxWidth:640}}>
        <div style={{position:"absolute",inset:0,borderRadius:12,background:`radial-gradient(ellipse at top,${T.goldGlow},transparent)`,pointerEvents:"none"}}/>
        <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:T.text,marginBottom:20}}>Student Information</h3>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
          <Field label="First Name *"><Input value={form.firstName} onChange={set("firstName")} placeholder="e.g. John"/></Field>
          <Field label="Last Name *"><Input value={form.lastName} onChange={set("lastName")} placeholder="e.g. Toua"/></Field>
          <Field label="Gender">
            <Select value={form.gender} onChange={set("gender")}>
              <option value="M">Male</option>
              <option value="F">Female</option>
              <option value="O">Other</option>
            </Select>
          </Field>
          <Field label="Date of Birth *"><Input value={form.dob} onChange={set("dob")} type="date"/></Field>
          <Field label="Email Address *"><Input value={form.email} onChange={set("email")} type="email" placeholder="student@wpu.ac.pg"/></Field>
          <Field label="Contact Number"><Input value={form.contact} onChange={set("contact")} placeholder="70XXXXXX"/></Field>
        </div>
        <Field label="Address"><Input value={form.address} onChange={set("address")} placeholder="Province, PNG"/></Field>
        <Field label="Status">
          <Select value={form.status} onChange={set("status")}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </Select>
        </Field>
        <div style={{marginTop:8,padding:"12px 14px",background:T.bg3,borderRadius:8,border:`1px solid ${T.borderSub}`,fontSize:12,color:T.textDim}}>
          ℹ A system-generated Student ID and temporary password will be created automatically and displayed upon submission.
        </div>
        <div style={{marginTop:20,display:"flex",gap:10}}>
          <button onClick={submit} style={S.btn("gold")}>✦ Create Student Account</button>
          <button onClick={()=>setForm({firstName:"",lastName:"",gender:"M",dob:"",email:"",contact:"",address:"",status:"Active"})} style={S.btn("outline")}>Clear</button>
        </div>
      </div>
    </div>
  );
}

function HECASReport({ students, enrolments }) {
  const eligible = students
    .map(s=>({...s,gpa:parseFloat(calcGPA(s.id,enrolments))}))
    .filter(s=>s.gpa>=2.5)
    .sort((a,b)=>b.gpa-a.gpa);

  return (
    <div style={{padding:32}}>
      <SectionHeader
        title="HECAS Eligibility Report"
        subtitle="Students with Cumulative GPA ≥ 2.5 — Semester 1, 2025."
        action={<button style={S.btn("outline","sm")}>⬇ Export CSV</button>}
      />
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:24}}>
        <StatCard label="Eligible Students" value={eligible.length} sub="GPA ≥ 2.5" icon="★" accent="rgba(34,197,94,0.12)"/>
        <StatCard label="Average GPA" value={eligible.length?(eligible.reduce((s,x)=>s+x.gpa,0)/eligible.length).toFixed(2):0} sub="Among eligible" icon="◈"/>
        <StatCard label="Top GPA" value={eligible[0]?.gpa.toFixed(2)||0} sub={eligible[0]?`${eligible[0].firstName} ${eligible[0].lastName}`:"—"} icon="✦"/>
      </div>
      <div style={{...S.card}}>
        <div style={{marginBottom:20,padding:"10px 14px",borderRadius:8,background:"rgba(34,197,94,0.08)",border:"1px solid rgba(34,197,94,0.2)",fontSize:12,color:"#22C55E"}}>
          ★ HECAS (Higher Education Contribution and Support) — Eligibility threshold: Cumulative GPA ≥ 2.5
        </div>
        <DataTable
          cols={["Rank","Student ID","Full Name","Email","Contact","GPA","Status"]}
          rows={eligible.map((s,i)=>[
            <span style={{fontFamily:"'DM Mono',monospace",color:T.textDim,fontSize:12}}>#{i+1}</span>,
            <span style={{fontFamily:"'DM Mono',monospace",color:T.gold,fontSize:12}}>{s.id}</span>,
            <strong>{s.firstName} {s.lastName}</strong>,
            s.email,
            s.contact,
            <span style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:T.success}}>{s.gpa.toFixed(2)}</span>,
            <span style={S.badge("green")}>Eligible</span>,
          ])}
          emptyMsg="No students currently meet HECAS criteria."
        />
      </div>
    </div>
  );
}

// ─── STUDENT SERVICES PAGES ───────────────────────────────────────────────────
function ServicesDashboard({ rooms, allocations, students }) {
  const available = rooms.filter(r=>r.status==="Available").length;
  const occupied = rooms.filter(r=>r.status==="Occupied").length;
  return (
    <div style={{padding:32}}>
      <SectionHeader title="Student Services" subtitle="Dormitory allocation and occupancy management."/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:28}}>
        <StatCard label="Total Rooms" value={rooms.length} sub="Across all dormitories" icon="◈" delay={0}/>
        <StatCard label="Available" value={available} sub="Ready for allocation" icon="✦" accent="rgba(34,197,94,0.12)" delay={0.05}/>
        <StatCard label="Occupied" value={occupied} sub="Currently allocated" icon="◎" accent={T.goldGlow} delay={0.1}/>
        <StatCard label="Active Allocations" value={allocations.length} sub="This semester" icon="★" delay={0.15}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
        {DORMITORIES.map((d,i)=>{
          const dFloors = FLOORS.filter(f=>f.dormID===d.id);
          const dRooms = ROOMS.filter(r=>dFloors.map(f=>f.id).includes(r.floorID));
          const dOcc = dRooms.filter(r=>r.status==="Occupied").length;
          return (
            <div key={d.id} style={{...S.card,animation:`fadeUp 0.4s ${0.2+i*0.08}s ease both`}}>
              <div style={{position:"absolute",inset:0,borderRadius:12,background:`radial-gradient(ellipse at top right,${T.goldGlow},transparent)`,pointerEvents:"none"}}/>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:T.text,marginBottom:8}}>{d.name}</div>
              <div style={{display:"flex",gap:8,marginBottom:16}}>
                <span style={S.badge("blue")}>{d.gender}</span>
                <span style={S.badge("gold")}>{d.floors} Floors</span>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                <div style={{background:T.bg3,borderRadius:6,padding:"8px 10px",textAlign:"center"}}>
                  <div style={{fontSize:20,fontWeight:700,color:T.text,fontFamily:"'Playfair Display',serif"}}>{dRooms.length}</div>
                  <div style={{fontSize:10,color:T.textDim}}>Total Rooms</div>
                </div>
                <div style={{background:T.bg3,borderRadius:6,padding:"8px 10px",textAlign:"center"}}>
                  <div style={{fontSize:20,fontWeight:700,color:T.success,fontFamily:"'Playfair Display',serif"}}>{dRooms.length-dOcc}</div>
                  <div style={{fontSize:10,color:T.textDim}}>Available</div>
                </div>
              </div>
              <div style={{marginTop:12}}>
                <div style={{height:6,background:T.bg3,borderRadius:3}}>
                  <div style={{width:`${dRooms.length?dOcc/dRooms.length*100:0}%`,height:"100%",borderRadius:3,background:T.gold,transition:"width 0.5s"}}/>
                </div>
                <div style={{fontSize:10,color:T.textDim,marginTop:4}}>{Math.round(dRooms.length?dOcc/dRooms.length*100:0)}% occupied</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RoomDirectory({ rooms }) {
  const [filterDorm, setFilterDorm] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const filtered = rooms.filter(r=>{
    const floor = FLOORS.find(f=>f.id===r.floorID)||{};
    const matchDorm = filterDorm==="all" || floor.dormID===parseInt(filterDorm);
    const matchStatus = filterStatus==="all" || r.status===filterStatus;
    return matchDorm && matchStatus;
  });

  return (
    <div style={{padding:32}}>
      <SectionHeader title="Room Directory" subtitle="All dormitory rooms and their current availability."/>
      <div style={{display:"flex",gap:12,marginBottom:20}}>
        <div style={{flex:1}}>
          <Select value={filterDorm} onChange={setFilterDorm}>
            <option value="all">All Dormitories</option>
            {DORMITORIES.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}
          </Select>
        </div>
        <div style={{flex:1}}>
          <Select value={filterStatus} onChange={setFilterStatus}>
            <option value="all">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Occupied">Occupied</option>
          </Select>
        </div>
        <span style={{...S.badge(filterStatus==="Available"?"green":filterStatus==="Occupied"?"gold":"blue"),alignSelf:"center"}}>{filtered.length} rooms</span>
      </div>
      <div style={{...S.card}}>
        <DataTable
          cols={["Room ID","Dormitory","Floor","Room No.","Type","Capacity","Status"]}
          rows={filtered.map(r=>{
            const floor = FLOORS.find(f=>f.id===r.floorID)||{};
            const dorm = DORMITORIES.find(d=>d.id===floor.dormID)||{};
            return [
              <span style={{fontFamily:"'DM Mono',monospace",color:T.textDim,fontSize:12}}>#{r.id}</span>,
              dorm.name,
              floor.name,
              <span style={{fontFamily:"'DM Mono',monospace",color:T.gold,fontWeight:600}}>{r.number}</span>,
              r.type,
              `${r.capacity} person${r.capacity>1?"s":""}`,
              <StatusBadge status={r.status}/>,
            ];
          })}
        />
      </div>
    </div>
  );
}

function AllocateRoom({ students, rooms, allocations, setAllocations, setRooms, notify }) {
  const [form,setForm] = useState({studentID:"",dormID:"",floorID:"",roomID:"",semester:1,year:2025,startDate:"",endDate:""});
  const set=(k)=>(v)=>setForm(f=>({...f,[k]:v}));

  const dormFloors = FLOORS.filter(f=>f.dormID===parseInt(form.dormID));
  const floorRooms = rooms.filter(r=>r.floorID===parseInt(form.floorID)&&r.status==="Available");

  const submit=()=>{
    if(!form.studentID||!form.roomID||!form.startDate||!form.endDate){notify("Please fill all required fields.","error");return;}
    const existing=allocations.find(a=>a.studentID===form.studentID&&a.semester===parseInt(form.semester)&&a.year===parseInt(form.year)&&a.status==="Active");
    if(existing){notify("Student already has an active allocation for this semester.","error");return;}
    const newA={id:allocations.length+1,...form,roomID:parseInt(form.roomID),semester:parseInt(form.semester),year:parseInt(form.year),status:"Active"};
    setAllocations([...allocations,newA]);
    setRooms(rooms.map(r=>r.id===parseInt(form.roomID)?{...r,status:"Occupied"}:r));
    notify("Room successfully allocated to student!");
    setForm({studentID:"",dormID:"",floorID:"",roomID:"",semester:1,year:2025,startDate:"",endDate:""});
  };

  return (
    <div style={{padding:32}}>
      <SectionHeader title="Allocate Room" subtitle="Assign a student to a dormitory room for the semester."/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
        <div style={{...S.card}}>
          <div style={{position:"absolute",inset:0,borderRadius:12,background:`radial-gradient(ellipse at top,${T.goldGlow},transparent)`,pointerEvents:"none"}}/>
          <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:T.text,marginBottom:20}}>Allocation Form</h3>
          <Field label="Student *">
            <Select value={form.studentID} onChange={set("studentID")}>
              <option value="">— Select Student —</option>
              {students.filter(s=>s.status==="Active").map(s=><option key={s.id} value={s.id}>{s.id} – {s.firstName} {s.lastName}</option>)}
            </Select>
          </Field>
          <Field label="Dormitory *">
            <Select value={form.dormID} onChange={v=>{setForm(f=>({...f,dormID:v,floorID:"",roomID:""}));}}>
              <option value="">— Select Dormitory —</option>
              {DORMITORIES.map(d=><option key={d.id} value={d.id}>{d.name} ({d.gender})</option>)}
            </Select>
          </Field>
          <Field label="Floor *">
            <Select value={form.floorID} onChange={v=>setForm(f=>({...f,floorID:v,roomID:""}))}>
              <option value="">— Select Floor —</option>
              {dormFloors.map(f=><option key={f.id} value={f.id}>{f.name}</option>)}
            </Select>
          </Field>
          <Field label="Room (Available Only) *">
            <Select value={form.roomID} onChange={set("roomID")}>
              <option value="">— Select Room —</option>
              {floorRooms.map(r=><option key={r.id} value={r.id}>Room {r.number} – {r.type} ({r.capacity} person{r.capacity>1?"s":""})</option>)}
            </Select>
          </Field>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <Field label="Semester"><Select value={form.semester} onChange={set("semester")}><option value={1}>Semester 1</option><option value={2}>Semester 2</option></Select></Field>
            <Field label="Year"><Select value={form.year} onChange={set("year")}><option value={2025}>2025</option><option value={2026}>2026</option></Select></Field>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <Field label="Start Date *"><Input value={form.startDate} onChange={set("startDate")} type="date"/></Field>
            <Field label="End Date *"><Input value={form.endDate} onChange={set("endDate")} type="date"/></Field>
          </div>
          <div style={{marginTop:8,display:"flex",gap:10}}>
            <button onClick={submit} style={S.btn("gold")}>✦ Allocate Room</button>
            <button onClick={()=>setForm({studentID:"",dormID:"",floorID:"",roomID:"",semester:1,year:2025,startDate:"",endDate:""})} style={S.btn("outline")}>Clear</button>
          </div>
        </div>

        {/* Current allocations */}
        <div style={{...S.card}}>
          <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:T.text,marginBottom:16}}>Active Allocations</h3>
          <DataTable
            cols={["Student","Room","Dorm","Semester","Status"]}
            rows={allocations.filter(a=>a.status==="Active").map(a=>{
              const s=students.find(x=>x.id===a.studentID)||{};
              const r=ROOMS.find(x=>x.id===a.roomID)||{};
              const fl=FLOORS.find(x=>x.id===r.floorID)||{};
              const d=DORMITORIES.find(x=>x.id===fl.dormID)||{};
              return [
                `${s.firstName} ${s.lastName}`,
                <span style={{fontFamily:"'DM Mono',monospace",color:T.gold}}>#{r.number}</span>,
                d.name,
                `S${a.semester} ${a.year}`,
                <StatusBadge status={a.status}/>,
              ];
            })}
            emptyMsg="No active allocations."
          />
        </div>
      </div>
    </div>
  );
}

function OccupancyReport({ rooms, allocations, students }) {
  const [filterDorm, setFilterDorm] = useState("all");
  return (
    <div style={{padding:32}}>
      <SectionHeader
        title="Occupancy Report"
        subtitle="Complete dormitory occupancy for Semester 1, 2025."
        action={<button style={S.btn("outline","sm")}>⬇ Export PDF</button>}
      />
      <div style={{marginBottom:20}}>
        <Select value={filterDorm} onChange={setFilterDorm}>
          <option value="all">All Dormitories</option>
          {DORMITORIES.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}
        </Select>
      </div>
      <div style={{...S.card}}>
        <DataTable
          cols={["Room","Dormitory","Floor","Type","Capacity","Occupant","Status"]}
          rows={rooms
            .filter(r=>{
              if(filterDorm==="all") return true;
              const fl=FLOORS.find(f=>f.id===r.floorID)||{};
              return fl.dormID===parseInt(filterDorm);
            })
            .map(r=>{
              const fl=FLOORS.find(f=>f.id===r.floorID)||{};
              const d=DORMITORIES.find(x=>x.id===fl.dormID)||{};
              const alloc=allocations.find(a=>a.roomID===r.id&&a.status==="Active");
              const stu=alloc?students.find(s=>s.id===alloc.studentID):null;
              return [
                <span style={{fontFamily:"'DM Mono',monospace",color:T.gold}}>#{r.number}</span>,
                d.name,
                fl.name,
                r.type,
                r.capacity,
                stu?`${stu.firstName} ${stu.lastName}`:<span style={{color:T.textDim,fontSize:12}}>—</span>,
                <StatusBadge status={r.status}/>,
              ];
            })
          }
        />
      </div>
    </div>
  );
}

// ─── LECTURER PAGES ───────────────────────────────────────────────────────────
function LecturerDashboard({ user, enrolments }) {
  const myOfferings = OFFERINGS.filter(o=>o.staffID===user.id);
  const totalStudents = myOfferings.reduce((s,o)=>s+o.enrolled,0);
  return (
    <div style={{padding:32}}>
      <SectionHeader title="Lecturer Portal" subtitle={`Academic dashboard — ${user.name}`}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:28}}>
        <StatCard label="My Units" value={myOfferings.length} sub="Teaching this semester" icon="◈"/>
        <StatCard label="Total Students" value={totalStudents} sub="Across all my units" icon="◎"/>
        <StatCard label="Semester" value="S1 / 2025" sub="Western Pacific University" icon="✦"/>
      </div>
      <div style={{...S.card}}>
        <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:T.text,marginBottom:16}}>My Unit Offerings</h3>
        <DataTable
          cols={["Unit Code","Unit Name","Location","Enrolled","Capacity","Fill"]}
          rows={myOfferings.map(o=>{
            const unit=UNITS.find(u=>u.code===o.unitCode)||{};
            const pct=Math.round(o.enrolled/o.maxEnrolment*100);
            return [
              <span style={{fontFamily:"'DM Mono',monospace",color:T.gold}}>{unit.code}</span>,
              unit.name, o.location,
              <strong>{o.enrolled}</strong>,
              o.maxEnrolment,
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:80,height:6,background:T.bg3,borderRadius:3}}>
                  <div style={{width:`${pct}%`,height:"100%",borderRadius:3,background:pct>85?T.danger:T.gold}}/>
                </div>
                <span style={{fontSize:11,color:T.textMid}}>{pct}%</span>
              </div>,
            ];
          })}
        />
      </div>
    </div>
  );
}

function LecturerUnits({ user }) {
  const myOfferings = OFFERINGS.filter(o=>o.staffID===user.id);
  return (
    <div style={{padding:32}}>
      <SectionHeader title="My Units" subtitle="Unit offerings assigned to you this semester."/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))",gap:16}}>
        {myOfferings.map((o,i)=>{
          const unit=UNITS.find(u=>u.code===o.unitCode)||{};
          const pct=Math.round(o.enrolled/o.maxEnrolment*100);
          return (
            <div key={o.id} style={{...S.card,animation:`fadeUp 0.4s ${i*0.06}s ease both`}}>
              <div style={{position:"absolute",inset:0,borderRadius:12,background:`radial-gradient(ellipse at top right,${T.goldGlow},transparent)`,pointerEvents:"none"}}/>
              <div style={{fontFamily:"'DM Mono',monospace",fontSize:11,color:T.gold,marginBottom:6}}>{unit.code}</div>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:T.text,marginBottom:4}}>{unit.name}</div>
              <p style={{fontSize:12,color:T.textDim,lineHeight:1.5,marginBottom:14}}>{unit.desc}</p>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>
                {[["Location",o.location],["Semester",`S${o.semester} ${o.year}`],["Enrolled",o.enrolled],["Max",o.maxEnrolment]].map(([k,v])=>(
                  <div key={k} style={{background:T.bg3,borderRadius:6,padding:"8px 10px"}}>
                    <div style={{fontSize:9,color:T.textDim,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:2}}>{k}</div>
                    <div style={{fontSize:12,color:T.text,fontWeight:500}}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{height:6,background:T.bg3,borderRadius:3}}>
                <div style={{width:`${pct}%`,height:"100%",borderRadius:3,background:pct>85?T.danger:T.gold}}/>
              </div>
              <div style={{fontSize:10,color:T.textDim,marginTop:4}}>{pct}% capacity used</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LecturerStudentLists({ user, enrolments, students }) {
  const [selectedUnit, setSelectedUnit] = useState("");
  const myOfferings = OFFERINGS.filter(o=>o.staffID===user.id);
  const selected = myOfferings.find(o=>o.id===parseInt(selectedUnit));
  const unitStudents = selected ? enrolments.filter(e=>e.offeringID===selected.id) : [];

  return (
    <div style={{padding:32}}>
      <SectionHeader title="Student Lists" subtitle="View students enrolled in your unit offerings."/>
      <div style={{marginBottom:20,maxWidth:400}}>
        <Field label="Select Unit Offering">
          <Select value={selectedUnit} onChange={setSelectedUnit}>
            <option value="">— Select a unit —</option>
            {myOfferings.map(o=>{
              const u=UNITS.find(x=>x.code===o.unitCode)||{};
              return <option key={o.id} value={o.id}>{u.code} — {u.name} (S{o.semester} {o.year})</option>;
            })}
          </Select>
        </Field>
      </div>
      {selected && (
        <div style={{...S.card,animation:"fadeIn 0.3s ease both"}}>
          <div style={{marginBottom:16,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <div>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:T.text}}>{UNITS.find(u=>u.code===selected.unitCode)?.name}</h3>
              <p style={{fontSize:12,color:T.textDim,marginTop:2}}>Offering #{selected.id} — Semester {selected.semester}, {selected.year}</p>
            </div>
            <span style={S.badge("gold")}>{unitStudents.length} students</span>
          </div>
          <DataTable
            cols={["#","Student ID","Full Name","Email","Enrolment Date","Mark","Grade"]}
            rows={unitStudents.map((e,i)=>{
              const s=students.find(x=>x.id===e.studentID)||{};
              return [
                <span style={{color:T.textDim,fontSize:12}}>{i+1}</span>,
                <span style={{fontFamily:"'DM Mono',monospace",color:T.gold,fontSize:12}}>{s.id}</span>,
                <strong>{s.firstName} {s.lastName}</strong>,
                s.email,
                e.date,
                e.mark!=null?<strong>{e.mark}%</strong>:<span style={{color:T.textDim}}>—</span>,
                e.grade?<GradeBadge grade={e.grade}/>:<span style={{color:T.textDim}}>—</span>,
              ];
            })}
            emptyMsg="No students enrolled in this offering."
          />
        </div>
      )}
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("");
  const [toast, setToast] = useState(null);

  // Shared state
  const [students, setStudents]     = useState(STUDENTS);
  const [enrolments, setEnrolments] = useState(ENROLMENTS);
  const [allocations, setAllocations] = useState(ALLOCATIONS);
  const [rooms, setRooms]           = useState(ROOMS);

  const notify = (msg, type="success") => setToast({ msg, type });

  const defaultPages = { student:"s-dash", registrar:"r-dash", services:"d-dash", lecturer:"l-dash" };

  const login = (u) => { setUser(u); setPage(defaultPages[u.role]); };
  const logout = () => { setUser(null); setPage(""); };

  const PAGE_TITLES = {
    "s-dash":"Dashboard","s-catalogue":"Unit Catalogue","s-enrolment":"My Enrolments",
    "s-profile":"My Profile","s-transcript":"Academic Transcript",
    "r-dash":"Dashboard","r-students":"Student Records","r-add":"Add Student","r-hecas":"HECAS Report",
    "d-dash":"Dashboard","d-rooms":"Room Directory","d-allocate":"Allocate Room","d-occupancy":"Occupancy Report",
    "l-dash":"Dashboard","l-units":"My Units","l-students":"Student Lists",
  };

  const renderPage = () => {
    if (!user) return null;
    const props = { user, students, setStudents, enrolments, setEnrolments, allocations, setAllocations, rooms, setRooms, notify };
    const map = {
      "s-dash":      <StudentDashboard {...props}/>,
      "s-catalogue": <UnitCatalogue {...props}/>,
      "s-enrolment": <MyEnrolments {...props}/>,
      "s-profile":   <StudentProfile {...props}/>,
      "s-transcript":<Transcript {...props}/>,
      "r-dash":      <RegistrarDashboard {...props}/>,
      "r-students":  <StudentRecords {...props}/>,
      "r-add":       <AddStudent {...props}/>,
      "r-hecas":     <HECASReport {...props}/>,
      "d-dash":      <ServicesDashboard {...props}/>,
      "d-rooms":     <RoomDirectory {...props}/>,
      "d-allocate":  <AllocateRoom {...props}/>,
      "d-occupancy": <OccupancyReport {...props}/>,
      "l-dash":      <LecturerDashboard {...props}/>,
      "l-units":     <LecturerUnits {...props}/>,
      "l-students":  <LecturerStudentLists {...props}/>,
    };
    return map[page] || null;
  };

  if (!user) return (
    <>
      <FontLoader/>
      <style>{globalCSS}</style>
      <LoginPage onLogin={login}/>
      {toast && <Toast {...toast} onClose={()=>setToast(null)}/>}
    </>
  );

  return (
    <>
      <FontLoader/>
      <style>{globalCSS}</style>
      <div style={{ display:"flex", minHeight:"100vh", background:T.bg1 }}>
        <Sidebar user={user} currentPage={page} onNav={setPage} onLogout={logout}/>
        <div style={{flex:1,display:"flex",flexDirection:"column",minWidth:0,overflowX:"hidden"}}>
          <TopBar title={PAGE_TITLES[page]||"Portal"} sub={`${user.name} · ${user.id}`}/>
          <div style={{flex:1,overflowY:"auto"}}>
            {renderPage()}
          </div>
        </div>
      </div>
      {toast && <Toast {...toast} onClose={()=>setToast(null)}/>}
    </>
  );
}
