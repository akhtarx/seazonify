(function(){const ve="'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'",Je="linear-gradient(135deg, #3b82f6, #60a5fa, #22d3a8, #fbbf24)",bt="#3b82f6",Yt="#22d3a8",Gt="#fbbf24",$t="#f8fafc",Wt="#fff",jt="#181f2a",Jt="#e5e7eb",Ot="#334155",Xt="#64748b";let h=[],p=[],z=[],j={},ne=null,ue=null,xe=null,i=null,v=null,ae=null,ie=null,T=null,se=null,re=null,k=!1,w=!1,D=!1,R=0,le=!1,H=!1,Z=!1,fe=!1,me=()=>!1;const x=document.currentScript||(()=>{const e=document.getElementsByTagName("script");for(let o=e.length-1;o>=0;o--){const n=e[o].src||"";if(n.indexOf("controller.js")!==-1||n.indexOf("seazonify")!==-1)return e[o]}return null})(),Y=x?(x.getAttribute("data-sidebar")||"").trim().toLowerCase():"",Oe=x?(x.getAttribute("data-position")||"").trim().toLowerCase():"",Me=!(Y==="true"||Y==="show"||Y==="visible"||Y==="auto-hide"||Y==="bottom-right"||Y==="bottom-left"),vt=Y==="auto-hide",Xe=Y==="bottom-right"||Oe==="bottom-right"?"bottom-right":Y==="bottom-left"||Oe==="bottom-left"?"bottom-left":"right",Ke=!!(x&&x.getAttribute("data-auto-popup")==="true"),xt=!(x&&x.getAttribute("data-respect-media")==="false"),zt=!(x&&x.getAttribute("data-respect-routes")==="false"),qe=x&&x.getAttribute("data-exclude-paths")||"",Te=qe?qe.split(",").map(e=>e.trim().toLowerCase()).filter(Boolean):[],wt=x&&(x.getAttribute("data-audio-autoplay")||"").trim().toLowerCase()||"gesture",Ct=!!(x&&(x.getAttribute("data-hide-branding")||"").trim().toLowerCase()==="true"),G=x?(x.getAttribute("data-brand-color")||"").trim():"",Et=x?(x.getAttribute("data-theme")||"").trim().toLowerCase():"auto";function pe(){return h.length>0||p.length>0||z.length>0}const It=/(?:^|\/)(?:cart|checkout|basket|bag|payment|payments|pay|billing|order|orders|login|signin|sign-in|signup|sign-up|register|auth|oauth|sso|password|reset-password|forgot-password|verify|otp|2fa|admin|wp-admin)(?:$|\/|-|_)/i;function q(){const e=(window.location.pathname||"/").toLowerCase(),o=(window.location.hash||"").toLowerCase(),n=`${e}${o.startsWith("#/")?o.slice(1):""}`;if(Te.length>0)for(let a=0;a<Te.length;a++){const d=Te[a];if(d){if(d.endsWith("*")){if(n.startsWith(d.slice(0,-1)))return!0}else if(n===d||n.startsWith(d.endsWith("/")?d:d+"/"))return!0}}return zt?It.test(n):!1}const ke="https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/img/seazonify-logo.png";let Q=null;const Qe=new Set,et=new Set,y=()=>{},tt="seazonify_audio_consent",ot="seazonify_no_auto_popup",nt="seazonify_first_seen",At=()=>{try{return localStorage.getItem(tt)==="1"}catch(e){return!1}},ee=e=>{try{localStorage.setItem(tt,e?"1":"0")}catch(o){}y("audio consent set",e)},at=()=>{try{return localStorage.getItem(ot)==="1"}catch(e){return!1}},St=e=>{try{localStorage.setItem(ot,e?"1":"0")}catch(o){}y("noAutoPopup set",e)},it=()=>{try{return localStorage.getItem(nt)==="1"}catch(e){return!1}},Mt=()=>{try{localStorage.setItem(nt,"1")}catch(e){}y("first seen marked")},st="seazonify_audio_toggle",rt="seazonify_visual_toggle",lt="seazonify_combo_toggle",ct="seazonify_visited",Le=()=>{try{return localStorage.getItem(ct)!=="1"}catch(e){return!0}},_e=()=>{try{localStorage.setItem(ct,"1")}catch(e){}},Ne=()=>{if(Le())return!0;try{return localStorage.getItem(st)!=="0"}catch(e){return!0}},De=e=>{try{localStorage.setItem(st,e?"1":"0")}catch(o){}_e()},Pe=()=>{if(Le())return!0;try{return localStorage.getItem(rt)!=="0"}catch(e){return!0}},Fe=e=>{try{localStorage.setItem(rt,e?"1":"0")}catch(o){}_e()},dt=()=>{if(Le())return!0;try{return localStorage.getItem(lt)!=="0"}catch(e){return!0}},Ve=e=>{try{localStorage.setItem(lt,e?"1":"0")}catch(o){}_e()},qt=()=>window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;function Qt(){return Q||(Q=new Image,Q.src=ke,Q.onload=()=>{y("Logo cached")},Q.onerror=()=>{y("Logo cache failed")},Q)}function Tt(e){return et.has(e)?Promise.resolve():new Promise((o,n)=>{const a=new Image;a.onload=()=>{et.add(e),y("Image cached",e),o()},a.onerror=()=>{y("Image cache failed",e),n()},a.src=e})}function he(e){return Qe.has(e)?(y("Script already loaded",e),Promise.resolve()):new Promise((o,n)=>{const a=document.createElement("script");a.src=e,a.async=!0,a.onload=()=>{Qe.add(e),y("Script loaded",e),o()},a.onerror=()=>{y("Script load failed",e),n()},document.head.appendChild(a)})}let J=null,ce=null;function Re(){if(ce)return ce;const e=document.getElementById("szfy-controller-host");return e?(J=e,ce=e.shadowRoot||e,ce):(J=document.createElement("div"),J.id="szfy-controller-host",J.style.cssText="position:fixed;top:0;left:0;width:0;height:0;z-index:2147483647;overflow:visible;",ce=typeof J.attachShadow=="function"?J.attachShadow({mode:"open"}):J,(document.body||document.documentElement).appendChild(J),ce)}const ut=document.createElement("style");ut.textContent=`
    :host {
      all: initial;
      font-family: ${ve};
    }
    *, *::before, *::after {
      box-sizing: border-box;
    }
    .szfy-sidebar-btn {
      font-family: ${ve};
      position: fixed;
      top: 50%;
      right: 0;
      transform: translateY(-50%);
      z-index: 2147483646;
      background: #181f2a;
      color: #fff;
      border-radius: 40px 0 0 40px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.12);
      padding: 6px 12px 6px 8px;
      font-size: 0;
      cursor: pointer;
      border: 1px solid #232b3a;
      display: flex;
      align-items: center;
      gap: 0;
      transition: background 0.3s, box-shadow 0.2s, opacity 0.3s, transform 0.3s;
      opacity: 0.96;
      width: auto;
      height: auto;
    }
    .szfy-sidebar-btn.szfy-corner-br {
      top: auto;
      bottom: 20px;
      right: 20px;
      transform: none;
      border-radius: 9999px;
      padding: 10px;
    }
    .szfy-sidebar-btn.szfy-corner-bl {
      top: auto;
      bottom: 20px;
      left: 20px;
      right: auto;
      transform: none;
      border-radius: 9999px;
      padding: 10px;
    }
    .szfy-sidebar-btn.szfy-auto-hide.szfy-idle {
      opacity: 0.22;
      transform: translateY(-50%) translateX(65%);
    }
    .szfy-sidebar-btn.szfy-corner-br.szfy-auto-hide.szfy-idle,
    .szfy-sidebar-btn.szfy-corner-bl.szfy-auto-hide.szfy-idle {
      opacity: 0.25;
      transform: scale(0.88);
    }
    .szfy-sidebar-btn.szfy-auto-hide:hover,
    .szfy-sidebar-btn.szfy-auto-hide:focus-visible {
      opacity: 1;
      transform: translateY(-50%) translateX(0);
    }
    .szfy-sidebar-btn.szfy-corner-br.szfy-auto-hide:hover,
    .szfy-sidebar-btn.szfy-corner-br.szfy-auto-hide:focus-visible,
    .szfy-sidebar-btn.szfy-corner-bl.szfy-auto-hide:hover,
    .szfy-sidebar-btn.szfy-corner-bl.szfy-auto-hide:focus-visible {
      opacity: 1;
      transform: scale(1);
    }
    .szfy-sidebar-btn.white {
      background: #fff;
      color: #181f2a;
      border: 1px solid #e5e7eb;
    }
    .szfy-sidebar-btn:hover {
      background: #232b3a;
      box-shadow: 0 4px 18px rgba(0,0,0,0.13);
      opacity: 1;
    }
    .szfy-sidebar-logo {
      width: 22px;
      height: 22px;
      display: block;
      transition: width 0.2s, height 0.2s;
    }
    @media (max-width: 600px) {
      .szfy-sidebar-btn {
        padding: 4px 8px 4px 6px;
      }
      .szfy-sidebar-logo {
        width: 18px;
        height: 18px;
      }
    }
    .szfy-overlay {
      font-family: ${ve};
      position: fixed;
      inset: 0;
      background: rgba(8, 12, 21, 0.7);
      backdrop-filter: blur(8px);
      z-index: 2147483647;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: szfy-fade-in 0.2s ease-out;
    }
    @keyframes szfy-fade-in {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .szfy-modal {
      font-family: ${ve};
      background: rgba(24, 31, 42, 0.82);
      border-radius: 20px;
      box-shadow: 0 12px 40px rgba(0,0,0,0.3);
      border: 1px solid rgba(255, 255, 255, 0.08);
      padding: 18px 14px 14px 14px;
      min-width: 280px;
      max-width: 420px;
      max-height: 85vh;
      width: 90%;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      animation: szfy-pop-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      color: #f8fafc;
      overflow-y: auto;
      scrollbar-width: none;
    }
    .szfy-modal::-webkit-scrollbar { display: none; }
    .szfy-nature {
      position: absolute;
      pointer-events: none;
      z-index: 0;
      opacity: 0.1;
      animation: szfy-nature-float 8s infinite alternate ease-in-out;
      filter: blur(0.5px);
    }
    @keyframes szfy-nature-float {
      0% { transform: translateY(0) rotate(0deg) scale(1); }
      100% { transform: translateY(-8px) rotate(2deg) scale(1.05); }
    }
    .szfy-nature.n1 { --c1: #2d5016; --c2: #4a7c59; --c3: #6b8e23; left: 8px; top: 12px; width: 36px; animation-delay: 0s; }
    .szfy-nature.n2 { --c1: #8b4513; --c2: #cd853f; --c3: #daa520; right: 12px; top: 24px; width: 32px; animation-delay: 1.8s; }
    .szfy-nature.n3 { --c1: #228b22; --c2: #32cd32; --c3: #90ee90; left: 32px; bottom: 16px; width: 28px; animation-delay: 3.2s; }
    .szfy-nature.n4 { --c1: #556b2f; --c2: #6b8e23; --c3: #9acd32; right: 24px; bottom: 8px; width: 40px; animation-delay: 2.4s; }
    .szfy-nature.n5 { --c1: #8b0000; --c2: #dc143c; --c3: #ff6347; left: 20px; top: 50%; width: 24px; animation-delay: 4.1s; }
    .szfy-nature.n6 { --c1: #2f4f4f; --c2: #708090; --c3: #a9a9a9; right: 40px; top: 60%; width: 30px; animation-delay: 1.5s; }
    @keyframes szfy-pop-in {
      from { transform: scale(0.96); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
    .szfy-modal .szfy-close {
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 18px;
      color: #94a3b8;
      cursor: pointer;
      transition: all 0.15s ease;
      width: 26px;
      height: 26px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10;
    }
    .szfy-modal .szfy-close:hover {
      color: #ef4444;
      background: rgba(239, 68, 68, 0.1);
      border-color: rgba(239, 68, 68, 0.2);
    }
    .szfy-modal .szfy-feedback {
      position: absolute;
      top: 10px;
      left: 10px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 14px;
      color: #94a3b8;
      cursor: pointer;
      transition: all 0.15s ease;
      width: 26px;
      height: 26px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10;
    }
    .szfy-modal .szfy-feedback:hover {
      color: #3b82f6;
      background: rgba(59, 130, 246, 0.1);
      border-color: rgba(59, 130, 246, 0.2);
    }
    .szfy-brand {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1px;
      margin-bottom: 10px;
      z-index: 2;
    }
    .szfy-brand img {
      height: 32px;
      width: 32px;
      border-radius: 9px;
      margin-bottom: 0;
    }
    .szfy-brand span {
      font-size: 1.35rem;
      font-weight: 800;
      letter-spacing: -0.01em;
      background: ${Je};
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      display: block;
      text-align: center;
    }
    .szfy-message {
      font-size: 0.92rem;
      color: #cbd5e1;
      margin-bottom: 12px;
      text-align: center;
      font-weight: 500;
      line-height: 1.4;
      opacity: 0.9;
      z-index: 2;
      max-width: 340px;
    }
    .szfy-instructions {
      font-size: 0.8rem;
      color: #94a3b8;
      text-align: center;
      font-weight: 400;
      z-index: 2;
      margin-bottom: 10px;
    }
    .szfy-cards {
      width: 100%;
      display: flex;
      gap: 10px;
      z-index: 2;
      justify-content: center;
      flex-wrap: nowrap;
      margin-bottom: 16px;
    }
    .szfy-card {
      background: rgba(30, 41, 59, 0.45);
      border: 1px solid rgba(255, 255, 255, 0.05);
      border-radius: 14px;
      padding: 10px 8px;
      min-width: 0;
      flex: 1 1 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      transition: all 0.2s ease;
      cursor: pointer;
      user-select: none;
    }
    .szfy-card:hover {
      background: rgba(30, 41, 59, 0.6);
      border-color: rgba(255, 255, 255, 0.12);
    }
    .szfy-card.selected {
      background: rgba(59, 130, 246, 0.1);
      border-color: rgba(59, 130, 246, 0.4);
    }
    .szfy-thumb {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      margin-bottom: 6px;
      object-fit: cover;
      border: 1px solid rgba(255, 255, 255, 0.12);
      padding: 1px;
    }
    .szfy-label {
      font-size: 0.82rem;
      font-weight: 700;
      margin-bottom: 1px;
      color: #f1f5f9;
    }
    .szfy-desc {
      font-size: 0.7rem;
      color: #94a3b8;
      text-align: center;
      line-height: 1.2;
    }
    .szfy-powered {
      font-size: 0.68rem;
      color: #64748b;
      margin-top: 10px;
      text-align: center;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 3px;
    }
    .szfy-powered .szfy-brand-gradient {
      font-weight: bold;
      background: ${Je};
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-size: 0.72rem;
    }
    .szfy-powered a {
      color: ${bt};
      text-decoration: none;
      font-weight: 600;
      opacity: 0.9;
    }
    @media (max-width: 600px) {
      .szfy-modal {
        width: 88%;
        padding: 14px 12px 12px 12px;
      }
      .szfy-brand img { height: 28px; width: 28px; }
      .szfy-brand span { font-size: 1.15rem; }
      .szfy-message { font-size: 0.8rem; margin-bottom: 10px; max-width: 220px; }
      .szfy-cards { gap: 8px; margin-bottom: 12px; flex-wrap: nowrap; }
      .szfy-card { min-width: 0; padding: 8px 6px; }
      .szfy-thumb { width: 34px; height: 34px; border-radius: 8px; }
      .szfy-label { font-size: 0.78rem; }
      .szfy-desc { font-size: 0.65rem; }
    }
    @media (max-height: 500px) {
      .szfy-modal { padding-top: 10px; max-height: 92vh; }
      .szfy-brand { margin-bottom: 5px; }
      .szfy-brand img { height: 24px; width: 24px; }
      .szfy-brand span { font-size: 1rem; }
      .szfy-message { font-size: 0.75rem; margin-bottom: 8px; }
      .szfy-cards { margin-bottom: 8px; }
    }
  `,Re().appendChild(ut);let t={audio:!1,visual:!1,combo:!1,overlay:null,modal:null,btn:null,selectedAudio:0,selectedVisual:0,selectedCombo:0};function te(e){i&&(i.pause(),i.remove(),i=null),ne=e;const o=()=>{try{const r=localStorage.getItem("szfy_user_volume"),m=r!==null&&r!==""?parseFloat(r):NaN;return Number.isFinite(m)?Math.min(.8,Math.max(0,m)):null}catch(r){return null}},n=(()=>{const r=o();if(r!==null)return r;const m=x&&x.getAttribute("data-audio-volume"),I=m!==null&&m!==""?parseFloat(m):NaN,A=typeof e.volume=="number"?e.volume:Number.isFinite(I)?I:.25;return Math.min(.8,Math.max(0,A))})(),a=(r,m,I=2e3)=>{if(!r)return;if(r._szfyFadeRaf&&(cancelAnimationFrame(r._szfyFadeRaf),r._szfyFadeRaf=null),r._szfyFadeTimer&&(clearInterval(r._szfyFadeTimer),r._szfyFadeTimer=null),m<=0){r.volume=0;return}r.volume=0;const A=typeof performance!="undefined"&&performance.now?performance.now():Date.now(),C=W=>{if(!r||r.paused||r!==i){r._szfyFadeRaf=null;return}const U=(typeof performance!="undefined"&&performance.now&&typeof W=="number"?W:Date.now())-A,s=Math.min(1,Math.max(0,U/I)),c=1-Math.pow(1-s,2);r.volume=Math.min(m,m*c),s<1?r._szfyFadeRaf=requestAnimationFrame(C):r._szfyFadeRaf=null};r._szfyFadeRaf=requestAnimationFrame(C)},d=(r,m)=>{if(!r||!Number.isFinite(m)||m<=0)return;const I=()=>{try{const A=Number.isFinite(r.duration)&&r.duration>0?Math.max(0,r.duration-.25):m;r.currentTime=Math.min(m,A)}catch(A){}};r.readyState>=1?I():r.addEventListener("loadedmetadata",I,{once:!0})},u=r=>{if(R>0)return R;try{const m=pt();if(!m||!m.audio||!Number.isFinite(m.audio.pauseTime)||m.audio.pauseTime<=0)return 0;const I=r&&(r.url||r.src||r.audioJsUrl);return m.audio.src&&I&&m.audio.src===I||m.audio.name&&r&&r.name&&m.audio.name===r.name?m.audio.pauseTime:0}catch(m){return 0}};i=document.createElement("audio"),i.src=e.url,i.loop=e.loop!==!1,i.volume=0,i._szfyTargetVolume=n,i._szfyFadeIn=a,i.autoplay=!0,i.id="szfy-audio",y("playAudioEffect",{url:e.url,loop:i.loop,targetVolume:n});const f=u(e);f>0&&(d(i,f),R=0);let S=0;i.addEventListener("timeupdate",()=>{const r=Date.now();r-S<6e3||(S=r,i&&!i.paused&&i.currentTime>0&&P())}),document.body.appendChild(i);const E=i.play();le=!1,E&&typeof E.then=="function"?E.then(()=>{ee(!0),a(i,n,2e3)}).catch(()=>{le=!0,y("audioElement.play() blocked by browser - awaiting user gesture"),be()}):a(i,n,2e3),H=!1,(me()||q())&&(R=i.currentTime,i.pause(),H=!0),P()}function ze(){i&&(i.pause(),k=!0,R=i.currentTime,y("pauseAudioEffect at",R),P())}function He(){i&&i.paused&&(y("resumeAudioEffect"),i.play().then(()=>{ee(!0)}).catch(()=>{y("resume blocked; awaiting user gesture"),be()}),k=!1,P())}function we(){i&&(y("stopAudioEffect"),i.pause(),i.remove(),i=null),k=!1,R=0,P()}function $(e){if(ye(),!!e){if(ue=e,e.file){const o=e.file.startsWith("http")?e.file:`/effects/${e.file}`;he(o).then(()=>{const n=p.length,a=setInterval(()=>{p.length>n&&(clearInterval(a),$(p[p.length-1]))},50)}).catch(()=>{})}e.css&&(ae=document.createElement("style"),ae.textContent=e.css,document.head.appendChild(ae)),e.html&&(v=document.createElement("div"),v.innerHTML=e.html,v.id="szfy-visual",document.body.appendChild(v)),e.js&&(ie=document.createElement("script"),ie.textContent=e.js,document.body.appendChild(ie)),w=!1,v&&(me()||q())&&(v.style.display="none",Z=!0)}}function ft(){v&&(v.style.display="none",w=!0)}function kt(){v&&w&&(v.style.display="",w=!1)}function ye(){v&&(v.remove(),v=null),ae&&(ae.remove(),ae=null),ie&&(ie.remove(),ie=null),ue=null,w=!1}function Ue(e){return`szfy_combo_dismissed_${e&&e.name?String(e.name).trim().toLowerCase().replace(/[^a-z0-9_-]+/g,"_"):"default"}`}function Be(e){const o=Ue(e);try{sessionStorage.removeItem(o)}catch(n){}try{localStorage.removeItem(o)}catch(n){}}function mt(e,o){const n=String(o||j&&j.dismissCooldown||e&&e.defaultConfig&&e.defaultConfig.dismissCooldown||"0");if(!n||n==="0")return;const a=Ue(e);if(n==="session"){try{sessionStorage.setItem(a,"1")}catch(u){}return}if(n==="never"){try{localStorage.setItem(a,"never")}catch(u){}return}const d=n==="7d"?7*24*60*60*1e3:n==="24h"?24*60*60*1e3:0;if(d>0)try{localStorage.setItem(a,String(Date.now()+d))}catch(u){}}function Lt(e){const o=Ue(e);try{if(sessionStorage.getItem(o)==="1")return!0}catch(n){}try{const n=localStorage.getItem(o);if(!n)return!1;if(n==="never")return!0;const a=parseInt(n,10);if(!Number.isNaN(a)&&Date.now()<a)return!0;localStorage.removeItem(o)}catch(n){}return!1}function Ze(){try{typeof window.szfyComboCleanup=="function"&&(window.szfyComboCleanup(),window.szfyComboCleanup=null)}catch(e){}T&&(T.remove(),T=null),se&&(se.remove(),se=null),re&&(re.remove(),re=null)}function ge(e,o=!1){if(Ze(),!(!e||q())){if(!o&&Lt(e)){xe=e,D=!0,t.combo=!1;return}if(o&&Be(e),xe=e,D=!1,t.combo=!0,e.file&&!e.css&&!e.html&&!e.js){const n=e.file.startsWith("http")||e.file.startsWith("/")?e.file:`/effects/${e.file}`;he(n).catch(()=>{});return}if(e.html||e.css){T=document.createElement("div"),T.id="szfy-combo";const n=typeof T.attachShadow=="function"?T.attachShadow({mode:"open"}):T,a=document.createElement("style");if(a.textContent=":host { all: initial; display: block; } *, *::before, *::after { box-sizing: border-box; }",n.appendChild(a),e.css&&(se=document.createElement("style"),se.textContent=e.css,n.appendChild(se)),e.html){const d=document.createElement("div");d.className="szfy-combo-inner",d.innerHTML=e.html,d.addEventListener("click",u=>{(u.target&&u.target.closest?u.target.closest('[data-szfy-track="dismiss"]'):null)&&(mt(e,j&&j.dismissCooldown),D=!0,t.combo=!1)}),n.appendChild(d)}document.body.appendChild(T)}e.js&&(re=document.createElement("script"),re.textContent=e.js,document.body.appendChild(re))}}function _t(){Ze(),D=!0}function Nt(){if(z.length===0)return;D=!1;const e=Math.min(t.selectedCombo||z.length-1,z.length-1);ge(z[e],!0)}function P(){const e={audio:ne?{name:ne.name||null,src:ne.url||ne.src,paused:k,pauseTime:i&&Number.isFinite(i.currentTime)?i.currentTime:R||0}:null,visual:ue?{src:ue.url||ue.src,hidden:w}:null};y("saveSeazonifyState",e);try{localStorage.setItem("seazonify_state",JSON.stringify(e))}catch(o){}}const Ye=()=>{ne&&i&&P()};window.addEventListener("pagehide",Ye),window.addEventListener("beforeunload",Ye),document.addEventListener("visibilitychange",()=>{document.hidden&&Ye()});function pt(){try{const e=JSON.parse(localStorage.getItem("seazonify_state"))||{};return y("loadSeazonifyState",e),e}catch(e){return y("loadSeazonifyState parse failed"),{}}}function Ce(){const e={visualUrls:p.map(o=>o.file).filter(Boolean),audioUrls:h.map(o=>o.audioJsUrl).filter(Boolean),lastSaved:Date.now()};localStorage.setItem("seazonify_cdn_state",JSON.stringify(e))}function Dt(){try{return JSON.parse(localStorage.getItem("seazonify_cdn_state")||"{}")}catch(e){return{}}}const Pt=te;te=function(e){Pt(e),P()};const Ft=ze;ze=function(){Ft(),P()};const Vt=He;He=function(){Vt(),P()};const Rt=we;we=function(){Rt(),P()};const Ht=$;$=function(e){Ht(e),P()};const Ut=ye;ye=function(){Ut(),P()},window.addEventListener("DOMContentLoaded",()=>{const e=pt(),o=At();y("audio consent on load",o);function n(d=0){if(!e.audio||!Ne())return;typeof e.selectedAudio=="number"&&(t.selectedAudio=e.selectedAudio);const u=h.find(f=>e.audio.name&&f.name===e.audio.name||e.audio.src&&(f.url===e.audio.src||f.audioJsUrl===e.audio.src||f.src===e.audio.src));if(y("tryRestoreAudio",{attempt:d,name:e.audio.name,found:!!u}),u){if(t.audio=!0,(!e.audio||!o)&&(e.audio.paused=!0),te(u),i&&e.audio.pauseTime>0){const f=e.audio.pauseTime,S=()=>{try{const E=Number.isFinite(i.duration)&&i.duration>0?Math.max(0,i.duration-.25):f;i.currentTime=Math.min(f,E)}catch(E){}};i.readyState>=1?S():i.addEventListener("loadedmetadata",S,{once:!0})}e.audio.paused?(ze(),k=!0):k=!1,t.modal&&L();return}d<20&&setTimeout(()=>n(d+1),100)}function a(d=0){if(!e.visual||!Pe())return;typeof e.selectedVisual=="number"&&(t.selectedVisual=e.selectedVisual);const u=p.find(f=>e.visual.name&&f.name===e.visual.name||e.visual.src&&(f.url===e.visual.src||f.visualJsUrl===e.visual.src||f.src===e.visual.src||typeof f.file=="string"&&f.file===e.visual.src));if(y("tryRestoreVisual",{attempt:d,name:e.visual.name,found:!!u}),u){t.visual=!0,$(u),e.visual.hidden?(ft(),w=!0):w=!1,t.modal&&L();return}d<20&&setTimeout(()=>a(d+1),100)}n(),a()});function L(){var _,oe;if(!t.modal)return;y("renderModalContent",{audioCount:h.length,visualCount:p.length,stateAudio:t.audio,stateVisual:t.visual,audioPaused:k,audioPauseTime:R});const e=[];h.length&&((_=h[t.selectedAudio])!=null&&_.thumbnail)&&e.push(h[t.selectedAudio].thumbnail),p.length&&((oe=p[t.selectedVisual])!=null&&oe.thumbnail)&&e.push(p[t.selectedVisual].thumbnail),Promise.all(e.map(l=>Tt(l))).catch(()=>{}),Array.from(t.modal.children).forEach(l=>{!l.classList.contains("szfy-close")&&!l.classList.contains("szfy-feedback")&&!l.classList.contains("szfy-brand")&&!l.classList.contains("szfy-nature")&&t.modal.removeChild(l)});const o=document.createElement("div");if(o.className="szfy-message",o.textContent="Enjoy immersive soundscapes and stunning visuals as you explore this site.",t.modal.appendChild(o),h.length>0&&le){const l=document.createElement("div");l.setAttribute("role","status"),l.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 0 12px;padding:8px 10px 8px 12px;border-radius:10px;border:1px solid rgba(148,163,184,0.22);background:rgba(15,23,42,0.55);color:#cbd5e1;font-size:12px;line-height:1.3;";const g=document.createElement("div");g.style.cssText="display:flex;align-items:center;gap:8px;min-width:0;",g.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;opacity:0.85;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Tap to unmute ambient audio</span>';const b=G&&/^#[0-9a-fA-F]{3,8}$/.test(G)?G:"#3b82f6",M=document.createElement("button");M.type="button",M.textContent="Play",M.style.cssText="flex-shrink:0;padding:5px 12px;border-radius:7px;border:none;background:"+b+";color:#fff;font-size:12px;font-weight:600;cursor:pointer;line-height:1.2;transition:opacity 0.15s;",M.onmouseenter=()=>{M.style.opacity="0.9"},M.onmouseleave=()=>{M.style.opacity="1"},M.onclick=function(){ee(!0),le=!1,t.audio=!0,h.length&&te(h[t.selectedAudio]),L()},l.appendChild(g),l.appendChild(M),t.modal.appendChild(l)}const n=t.audio&&h.length>0&&!k,a=t.visual&&p.length>0&&!w,d=z.length>0,u=d?z[Math.min(t.selectedCombo||z.length-1,z.length-1)]:null,f=t.combo&&d&&!D,S=document.createElement("div");S.className="szfy-cards";const E="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOTRhM2I4IiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTkgMThoNXYtOC4yYTIgMiAwIDAgMC0xLjY3LTEuOTdsLTItLjMzQTIgMiAwIDAgMCA4IDkuNVYxOGF6Ij48L3BhdGg+PHBhdGggZD0iTTkgMTlhMyAzIDAgMSAwIDAtNmEzIDMgMCAwIDAgMCA2eiI+PC9wYXRoPjxwYXRoIGQ9Ik0xOCAxM2EzIDMgMCAxIDAgMC02YTMgMyAwIDAgMCAwIDZ6Ij48L3BhdGg+PC9zdmc+",r="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOTRhM2I4IiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTIgOGEyIDIgMCAwIDEgMi0yaDE2YTIgMiAwIDAgMSAyIDJ2OGEyIDIgMCAwIDEtMiAyaC0xNmEyIDIgMCAwIDEtMi0yeiI+PC9wYXRoPjxwYXRoIGQ9Ik0xMiAxM2EzIDMgMCAxIDAgMC02YTMgMyAwIDAgMCAwIDZ6Ij48L3BhdGg+PHBhdGggZD0iTTcgMjFoMTBNMTIgMTd2NCI+PC9wYXRoPjwvc3ZnPg==",m="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOTRhM2I4IiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0ibTEyIDMgMS45MTIgNS44MTNMMjAgMTBsLTYuMDg4IDEuMTg3TDEyIDE3bC0xLjkxMi01LjgxM0w0IDEwbDYuMDg4LTEuMTg3TDEyIDN6Ij48L3BhdGg+PC9zdmc+",I=document.createElement("div");I.className="szfy-card"+(n?" selected":"");const A=h.length&&h[t.selectedAudio].thumbnail?h[t.selectedAudio].thumbnail:E;I.innerHTML=`<img class="szfy-thumb" src="${A}" alt="Audio Effect" /><div class="szfy-label">Audio</div><div class="szfy-desc">${h.length?h[t.selectedAudio].name:"No audio loaded."}</div>`,I.onclick=()=>{y("audioCard.click",{hasEffects:h.length>0,isActive:t.audio,paused:k}),h.length>0&&(t.audio&&!k?(ze(),De(!1)):t.audio&&k?(He(),De(!0)):(t.audio=!0,De(!0),ee(!0),te(h[t.selectedAudio])),I.classList.toggle("selected",t.audio&&!k))};const C=document.createElement("div");C.className="szfy-card"+(a?" selected":"");const W=p.length&&p[t.selectedVisual].thumbnail?p[t.selectedVisual].thumbnail:r;if(C.innerHTML=`<img class="szfy-thumb" src="${W}" alt="Visual Effect" /><div class="szfy-label">Visual</div><div class="szfy-desc">${p.length?p[t.selectedVisual].name:"No visual loaded."}</div>`,C.onclick=()=>{y("visualCard.click",{hasEffects:p.length>0,isActive:t.visual,hidden:w}),p.length>0&&(t.visual&&!w?(ft(),Fe(!1)):t.visual&&w?(kt(),Fe(!0)):(t.visual=!0,Fe(!0),$(p[t.selectedVisual])),C.classList.toggle("selected",t.visual&&!w))},S.appendChild(I),S.appendChild(C),d&&u){const l=document.createElement("div");l.className="szfy-card"+(f?" selected":"");const g=u.thumbnail||u.thumbnail_url||u.thumbnailUrl||m;l.innerHTML=`<img class="szfy-thumb" src="${g}" alt="Campaign Effect" /><div class="szfy-label">Campaign</div><div class="szfy-desc">${u.name||"Active Campaign"}</div>`,l.onclick=()=>{t.combo&&!D?(_t(),Ve(!1)):t.combo&&D?(Be(u),Nt(),Ve(!0)):(Be(u),t.combo=!0,Ve(!0),ge(u,!0)),l.classList.toggle("selected",t.combo&&!D)},S.appendChild(l)}t.modal.appendChild(S);const U=document.createElement("div");if(U.className="szfy-instructions",U.textContent=d?"Toggle audio, visual, or campaign effects.":"Toggle audio or visual effects.",t.modal.appendChild(U),!Me){const l=document.createElement("div");l.style.margin="10px 0 0 0",l.style.display="flex",l.style.alignItems="center",l.style.gap="8px";const g=document.createElement("input");g.type="checkbox",g.id="szfy-hide-sidebar",g.checked=localStorage.getItem("szfyHideSidebar")==="1",g.onchange=function(){g.checked?(localStorage.setItem("szfyHideSidebar","1"),t.btn&&(t.btn.style.display="none")):(localStorage.removeItem("szfyHideSidebar"),t.btn&&(t.btn.style.display=""))};const b=document.createElement("label");b.htmlFor="szfy-hide-sidebar",b.style.fontSize="0.85em",b.style.color="#cbd5e1",b.textContent="Hide sidebar button",l.appendChild(g),l.appendChild(b),t.modal.appendChild(l)}if(Ke){const l=document.createElement("div");l.style.margin="8px 0 0 0",l.style.display="flex",l.style.alignItems="center",l.style.gap="8px";const g=document.createElement("input");g.type="checkbox",g.id="szfy-no-auto-popup",g.checked=at(),g.onchange=function(){St(g.checked)};const b=document.createElement("label");b.htmlFor="szfy-no-auto-popup",b.style.fontSize="0.85em",b.style.color="#cbd5e1",b.textContent="Don't auto-open on new pages or refresh",l.appendChild(g),l.appendChild(b),t.modal.appendChild(l)}const s=document.createElement("div");if(s.style.fontSize="0.85em",s.style.color="#a0aec0",s.style.marginTop="4px",s.style.textAlign="center",s.innerHTML="<strong>Tip:</strong> Press Ctrl+Shift+Z (or Cmd+Shift+Z on Mac) on desktop, or two-finger double-tap on mobile, to open this controller anytime.",t.modal.appendChild(s),h.length>0){const l=document.createElement("div");l.style.cssText="display:flex;align-items:center;gap:10px;margin:10px 0 6px;padding:8px 12px;border-radius:10px;border:1px solid rgba(148,163,184,0.22);background:rgba(15,23,42,0.35);";const g=document.createElement("span");g.style.cssText="font-size:11.5px;font-weight:600;color:#cbd5e1;white-space:nowrap;";const b=(()=>{try{const V=localStorage.getItem("szfy_user_volume"),je=V!==null&&V!==""?parseFloat(V):NaN;if(Number.isFinite(je))return Math.min(.8,Math.max(0,je))}catch(V){}return i?Math.min(.8,Math.max(0,i.volume||.25)):.25})(),M=document.createElement("span");M.style.cssText="font-size:11px;font-variant-numeric:tabular-nums;color:#94a3b8;min-width:34px;text-align:right;",M.textContent=Math.round(b/.8*100)+"%",g.textContent="Volume";const N=document.createElement("input");N.type="range",N.min="0",N.max="0.8",N.step="0.02",N.value=String(b),N.setAttribute("aria-label","Ambient audio volume"),N.style.cssText="flex:1;cursor:pointer;accent-color:"+(G&&/^#[0-9a-fA-F]{3,8}$/.test(G)?G:"#7c3aed")+";",N.oninput=()=>{const V=Math.min(.8,Math.max(0,parseFloat(N.value)||0));M.textContent=Math.round(V/.8*100)+"%";try{localStorage.setItem("szfy_user_volume",String(V))}catch(je){}i&&(i._szfyFadeRaf&&(cancelAnimationFrame(i._szfyFadeRaf),i._szfyFadeRaf=null),i._szfyFadeTimer&&(clearInterval(i._szfyFadeTimer),i._szfyFadeTimer=null),i.volume=V)},l.appendChild(g),l.appendChild(N),l.appendChild(M),t.modal.appendChild(l)}if(!Ct){const l=document.createElement("div");l.className="szfy-powered",G&&/^#[0-9a-fA-F]{3,8}$/.test(G)&&l.style.setProperty("--szfy-brand",G);const g=encodeURIComponent(window.location.hostname);l.innerHTML=`Bring your site to life with <a href="https://seazonify.com?ref=${g}" target="_blank" rel="noopener"><span class="szfy-brand-gradient">Seazonify</span></a>.`,t.modal.appendChild(l)}Et==="light"&&t.modal&&(t.modal.style.filter="none",t.modal.setAttribute("data-szfy-theme","light")),B&&(document.removeEventListener("keydown",B,!0),B=null);const c=l=>{const g=["a[href]","button","input","select","textarea",'[tabindex]:not([tabindex="-1"])'];return Array.from(l.querySelectorAll(g.join(","))).filter(b=>!b.disabled&&b.tabIndex!==-1)};B=function(g){if(!t.modal){document.removeEventListener("keydown",B,!0),B=null;return}if(g.key!=="Tab")return;const b=c(t.modal);if(!b.length){g.preventDefault();return}const M=b[0],N=b[b.length-1],V=document.activeElement;g.shiftKey?(V===M||V===t.modal)&&(g.preventDefault(),N.focus()):V===N&&(g.preventDefault(),M.focus())},document.addEventListener("keydown",B,!0)}let B=null,O=null,X=null;function Ee(){X&&(clearTimeout(X),X=null),t.btn&&(t.btn.remove(),t.btn=null)}function Ie(){if(Me||!pe()){Ee();return}if(t.btn){localStorage.getItem("szfyHideSidebar")!=="1"&&(t.btn.style.display="");return}const e=document.createElement("button");if(e.className="szfy-sidebar-btn",Xe==="bottom-right"?e.classList.add("szfy-corner-br"):Xe==="bottom-left"&&e.classList.add("szfy-corner-bl"),vt){e.classList.add("szfy-auto-hide");const o=()=>{X&&clearTimeout(X),X=setTimeout(()=>{e.classList.add("szfy-idle")},3e3)},n=()=>{X&&clearTimeout(X),e.classList.remove("szfy-idle")};e.addEventListener("mouseenter",n),e.addEventListener("focus",n),e.addEventListener("touchstart",n,{passive:!0}),e.addEventListener("mouseleave",o),e.addEventListener("blur",o),o()}e.setAttribute("aria-label","Open Seazonify Controller"),e.innerHTML=`<img src="${ke}" alt="" class="szfy-sidebar-logo" />`,e.onclick=Ge,Re().appendChild(e),t.btn=e,localStorage.getItem("szfyHideSidebar")==="1"&&(e.style.display="none")}function Ge(){if(!pe()||t.overlay)return;const e=document.createElement("div");e.className="szfy-overlay",e.onclick=u=>{u.target===e&&K()};const o=document.createElement("div");o.className="szfy-modal",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.tabIndex=-1,o.innerHTML+=`
      <svg class="szfy-nature" style="display:none">
        <symbol id="szfy-leaf" viewBox="0 0 36 36">
          <path d="M18 2C15 3 12 5 10 8C8 12 9 16 11 20C13 24 16 26 18 28C20 26 23 24 25 20C27 16 28 12 26 8C24 5 21 3 18 2Z" fill="var(--c1)" fill-opacity="0.4"/>
          <path d="M18 4C16 5 14 7 13 9C12 12 13 15 14 18C15 21 17 23 18 25C19 23 21 21 22 18C23 15 24 12 23 9C22 7 20 5 18 4Z" fill="var(--c2)" fill-opacity="0.3"/>
          <path d="M18 6C17 7 16 8 15 10C14 12 15 14 16 16C17 18 18 19 18 20C18 19 19 18 20 16C21 14 22 12 21 10C20 8 19 7 18 6Z" fill="var(--c3)" fill-opacity="0.2"/>
        </symbol>
      </svg>
      <svg class="szfy-nature n1"><use href="#szfy-leaf" /></svg>
      <svg class="szfy-nature n2"><use href="#szfy-leaf" /></svg>
      <svg class="szfy-nature n3"><use href="#szfy-leaf" /></svg>
      <svg class="szfy-nature n4"><use href="#szfy-leaf" /></svg>
      <svg class="szfy-nature n5"><use href="#szfy-leaf" /></svg>
      <svg class="szfy-nature n6"><use href="#szfy-leaf" /></svg>
    `;const n=document.createElement("button");n.className="szfy-close",n.setAttribute("aria-label","Close Modal"),n.innerHTML="&times;",n.onclick=K,o.appendChild(n);const a=document.createElement("button");a.className="szfy-feedback",a.setAttribute("aria-label","Submit Feedback"),a.setAttribute("title","Give Feedback"),a.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>',a.onclick=()=>{const u=h.length?h[t.selectedAudio].name:"None",f=p.length?p[t.selectedVisual].name:"None",S=window.location.href,E=t.audio&&!k,r=t.visual&&!w,m=new URL("https://seazonify.com/feedback");m.searchParams.set("url",S),m.searchParams.set("audio_effect",E?u:"None"),m.searchParams.set("visual_effect",r?f:"None"),m.searchParams.set("audio_status",E?"active":"inactive"),m.searchParams.set("visual_status",r?"active":"inactive"),m.searchParams.set("utm_source",window.location.hostname),m.searchParams.set("utm_medium","controller_v2"),window.open(m.toString(),"_blank")},o.appendChild(a);const d=document.createElement("div");d.className="szfy-brand",d.innerHTML=`<img src="${ke}" alt="Seazonify Logo" /><span>Seazonify</span>`,o.appendChild(d),t.modal=o,L(),e.appendChild(o),Re().appendChild(e),t.overlay=e,O&&(document.removeEventListener("keydown",O,!0),O=null),O=function(f){f.key==="Escape"&&K()},document.addEventListener("keydown",O,!0);try{o.focus()}catch(u){}it()||Mt(),be()}function K(){O&&(document.removeEventListener("keydown",O,!0),O=null),B&&(document.removeEventListener("keydown",B,!0),B=null),t.overlay&&(t.overlay.remove(),t.overlay=null,t.modal=null)}function Bt(){const e=document.currentScript;if(!e)return;const o=e.getAttribute("visual"),n=e.getAttribute("audio"),a=e.getAttribute("combo"),d=e.getAttribute("data-combo-config");if(d)try{j=JSON.parse(d)}catch(u){j={}}y("loadEffectsFromURL",{visualParam:o,audioParam:n,comboParam:a}),o&&o.split(",").map(f=>f.trim()).forEach(f=>{ht(f)}),n&&n.split(",").map(f=>f.trim()).forEach(f=>{yt(f)}),a&&a.split(",").map(f=>f.trim()).forEach(f=>{Zt(f)})}function ht(e){he(e).then(()=>{setTimeout(()=>{p.length>0&&(Pe()?(t.visual=!0,$(p[0]),t.modal&&L()):t.visual=!1)},100)}).catch(()=>{})}function yt(e){he(e).then(()=>{setTimeout(()=>{if(h.length>0&&(Ne()?(t.audio=!0,te(h[0]),t.modal&&L()):t.audio=!1,Ke)){const o=it()?500:7e3;setTimeout(()=>{!t.overlay&&!at()&&Ge()},o)}},100)}).catch(()=>{})}function Zt(e){he(e).then(()=>{setTimeout(()=>{z.length>0?dt()?(t.combo=!0,ge(z[z.length-1]),t.modal&&L()):t.combo=!1:p.length>0&&(Pe()?(t.visual=!0,$(p[0]),t.modal&&L()):t.visual=!1)},100)}).catch(()=>{})}window.SeazonifyController={open:Ge,close:K,getComboRoot:()=>T&&T.shadowRoot?T.shadowRoot:document,getCapabilities:()=>{const e=window.innerWidth||1024,o=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),n=navigator.connection||navigator.mozConnection||navigator.webkitConnection||null,a=!!(n&&n.saveData),d=navigator.hardwareConcurrency||0,u=navigator.deviceMemory||0,f=a||d>0&&d<=2||u>0&&u<=2;return{isMobile:e<768,reducedMotion:o,saveData:a,lowPower:f}},setSidebarVisible:e=>{t.btn&&(t.btn.style.display=e?"flex":"none")},setAudio:e=>{y("API setAudio",e),t.audio=!!e,e&&h.length?te(h[t.selectedAudio]):we()},setVisual:e=>{y("API setVisual",e),t.visual=!!e,e&&p.length?$(p[t.selectedVisual]):ye()},isAudio:()=>!!t.audio,isVisual:()=>!!t.visual,injectAudioEffect:function(e){if(y("injectAudioEffect",e),!e)return;const o=e.thumbnail||e.thumbnail_url||e.thumbnailUrl;o&&(e.thumbnail=o,e.thumbnail_url=o);const n=h.findIndex(a=>a.name&&e.name&&a.name===e.name||a.url&&e.url&&a.url===e.url);if(n!==-1){const a=o||h[n].thumbnail||h[n].thumbnail_url;h[n]={...h[n],...e},a&&(h[n].thumbnail=a,h[n].thumbnail_url=a)}else h.push(e);Ce(),Ie(),t.modal&&L()},injectVisualEffect:function(e){if(y("injectVisualEffect",e),!e)return;const o=e.thumbnail||e.thumbnail_url||e.thumbnailUrl;o&&(e.thumbnail=o,e.thumbnail_url=o);const n=p.findIndex(a=>a.name&&e.name&&a.name===e.name||a.file&&e.file&&a.file===e.file);if(n!==-1){const a=o||p[n].thumbnail||p[n].thumbnail_url;p[n]={...p[n],...e},a&&(p[n].thumbnail=a,p[n].thumbnail_url=a),t.visual&&!w&&$(p[n])}else p.push(e);Ce(),Ie(),t.modal&&L()},clearAudioEffects:function(){y("clearAudioEffects"),h=[],we(),Ce(),pe()?t.modal&&L():(Ee(),K())},clearVisualEffects:function(){y("clearVisualEffects"),p=[],ye(),Ce(),pe()?t.modal&&L():(Ee(),K())},injectComboEffect:function(e){if(!e)return;const o=z.findIndex(a=>a.name&&e.name&&a.name===e.name||a.file&&e.file&&a.file===e.file),n=o!==-1?z[o]={...z[o],...e}:(z.push(e),e);dt()?(t.combo=!0,ge(n)):t.combo=!1,Ie(),t.modal&&L()},clearComboEffects:function(){z=[],t.combo=!1,D=!1,Ze(),pe()?t.modal&&L():(Ee(),K())},getComboConfig:function(){return{...j||{}}},setComboConfig:function(e){j={...e||{}},z.length>0&&ge(z[z.length-1])},dismissComboEffect:function(e){xe&&mt(xe,e),D=!0,t.combo=!1,t.modal&&L()},trackCampaignEvent:function(){}},Ie(),Bt();const de=Dt();de.visualUrls&&de.visualUrls.length>0&&de.visualUrls.forEach(e=>ht(e)),de.audioUrls&&de.audioUrls.length>0&&de.audioUrls.forEach(e=>yt(e));let Ae=0,$e=0,F=null;const gt=2e3;document.addEventListener("touchstart",function(e){if(!e.touches||e.touches.length!==2){F=null;return}const o=e.touches[0],n=e.touches[1];F={startTime:Date.now(),x1:o.clientX,y1:o.clientY,x2:n.clientX,y2:n.clientY,moved:!1}},{capture:!0,passive:!0}),document.addEventListener("touchmove",function(e){if(!F||!e.touches||e.touches.length<2)return;const o=e.touches[0],n=e.touches[1];(Math.hypot(o.clientX-F.x1,o.clientY-F.y1)>14||Math.hypot(n.clientX-F.x2,n.clientY-F.y2)>14)&&(F.moved=!0)},{capture:!0,passive:!0}),document.addEventListener("touchend",function(e){if(!F||e.touches&&e.touches.length>0)return;const o=F;F=null;const n=Date.now();if(!(o.moved||n-o.startTime>320))if(n-$e<=450){if($e=0,n-Ae<gt||!window.SeazonifyController||t.overlay||e.target&&e.target.closest&&e.target.closest(".szfy-modal"))return;window.SeazonifyController.open(),Ae=n}else $e=n},{capture:!0,passive:!0}),document.addEventListener("touchcancel",function(){F=null},{capture:!0,passive:!0}),document.addEventListener("keydown",function(e){if((e.ctrlKey||e.metaKey)&&e.shiftKey&&(e.key==="Z"||e.key==="z")){const o=Date.now();if(o-Ae<gt||!window.SeazonifyController||t.overlay)return;window.SeazonifyController.open(),Ae=o}});function be(){if(!le||wt!=="gesture")return;const e=()=>{if(!i){n();return}if(!Ne()||k){y("gesture resume aborted: audio toggled off or paused"),n();return}me()||q()||i.play().then(()=>{y("audio resumed after user gesture"),le=!1,H=!1,ee(!0),i&&i.volume===0&&typeof i._szfyFadeIn=="function"&&i._szfyTargetVolume>0&&i._szfyFadeIn(i,i._szfyTargetVolume,2e3),n()}).catch(()=>{})},o=["click","touchend","pointerup","keydown"],n=()=>{o.forEach(a=>document.removeEventListener(a,e,!0))};n(),o.forEach(a=>document.addEventListener(a,e,!0))}if(xt){let e=null,o=null,n=!1,a=null;const d=new Set,u=new Set,f=/(instagram\.com|tiktok\.com|youtube\.com|youtube-nocookie\.com|vimeo\.com|spotify\.com|soundcloud\.com|twitch\.tv|dailymotion\.com|facebook\.com\/plugins\/video|loom\.com|wistia\.(com|net)|streamable\.com|jwplayer\.com|bunny\.net|cloudflarestream\.com|music\.apple\.com|bandcamp\.com|podbean\.com|anchor\.fm|mixcloud\.com|audiomack\.com)/i;if(typeof HTMLMediaElement!="undefined"&&HTMLMediaElement.prototype&&!HTMLMediaElement.prototype.__szfyPatched){const s=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.__szfyPatched=!0,HTMLMediaElement.prototype.play=function(){try{if(this!==i&&!u.has(this)){u.add(this);const c=()=>{E(this)?A():C()};["play","playing","pause","ended","emptied","volumechange"].forEach(_=>{this.addEventListener(_,c)})}this!==i&&this.volume>0&&!(this.tagName==="VIDEO"&&this.muted)&&setTimeout(()=>{E(this)&&A()},0)}catch(c){}return s.apply(this,arguments)}}const S=s=>!!(s&&(s.tagName==="VIDEO"||s.tagName==="AUDIO")&&s!==i),E=s=>S(s)&&!s.paused&&!s.ended&&s.volume>0&&!(s.tagName==="VIDEO"&&s.muted),r=()=>{if(n)if(!a||!a.isConnected)n=!1,a=null;else return!0;for(const c of Array.from(d))(!c||c.closed)&&d.delete(c);if(d.size>0)return!0;const s=document.querySelectorAll("video, audio");for(let c=0;c<s.length;c++)if(E(s[c]))return!0;for(const c of Array.from(u)){if(E(c))return!0;(c.ended||!c.isConnected)&&u.delete(c)}return!1};me=()=>document.hidden||r();const m=()=>{o&&(clearInterval(o),o=null)},I=()=>{o||(o=setInterval(()=>{if(!H&&!Z){m();return}!document.hidden&&!fe&&!q()&&!r()&&C()},1500))},A=()=>{e&&(clearTimeout(e),e=null),i&&!i.paused&&(R=i.currentTime,i.pause(),H=!0),v&&!w&&v.style.display!=="none"&&(v.style.display="none",Z=!0),(H||Z)&&I()},C=()=>{e&&clearTimeout(e),e=setTimeout(()=>{e=null,!(document.hidden||fe||q()||r())&&(m(),H&&(H=!1,i&&!k&&t.audio&&i.play().then(()=>{ee(!0)}).catch(()=>{be()})),Z&&(Z=!1,v&&!w&&t.visual&&(v.style.display="")))},250)};["play","playing"].forEach(s=>{document.addEventListener(s,c=>{E(c.target)&&A()},!0)}),document.addEventListener("volumechange",s=>{S(s.target)&&(E(s.target)?A():C())},!0),["pause","ended","emptied"].forEach(s=>{document.addEventListener(s,c=>{S(c.target)&&C()},!0)}),document.addEventListener("visibilitychange",()=>{document.hidden?A():C()}),window.addEventListener("pagehide",A),window.addEventListener("pageshow",C),document.addEventListener("fullscreenchange",C),document.addEventListener("webkitendfullscreen",C,!0),window.addEventListener("blur",()=>{setTimeout(()=>{if(document.hidden)return;const s=document.activeElement;if(s&&s.tagName==="IFRAME"){const c=s.getAttribute("src")||s.src||"",_=s.getBoundingClientRect(),oe=_.width>=120&&_.height>=40;(f.test(c)||oe)&&(n=!0,a=s,A())}},0)});const W=()=>{if(!n)return;const s=a;n=!1,a=null;try{s&&typeof s.blur=="function"&&s.blur()}catch(c){}C()};let U=null;document.addEventListener("touchstart",s=>{const c=s.touches&&s.touches[0];U=c?{x:c.clientX,y:c.clientY}:null},{capture:!0,passive:!0}),document.addEventListener("touchend",s=>{if(!n||!U)return;const c=s.changedTouches&&s.changedTouches[0];if(!c)return;const _=Math.abs(c.clientX-U.x),oe=Math.abs(c.clientY-U.y);U=null,_<12&&oe<12&&W()},{capture:!0,passive:!0}),window.addEventListener("focus",W),document.addEventListener("pointerdown",s=>{s.pointerType!=="touch"&&W()},!0),document.addEventListener("keydown",W,!0),window.addEventListener("message",s=>{if(typeof s.data!="string"&&(!s.data||typeof s.data!="object"))return;let c=s.data;if(typeof c=="string")try{c=JSON.parse(c)}catch(oe){return}if(!c||typeof c!="object")return;const _=c.info&&typeof c.info.playerState=="number"?c.info.playerState:null;_===1||c.event==="play"?(s.source&&d.add(s.source),A()):(_===0||_===2||c.event==="pause"||c.event==="finish"||c.event==="ended")&&(s.source&&d.delete(s.source),n=!1,a=null,C())})}let We=!1;function Se(){We||(We=!0,setTimeout(()=>{if(We=!1,q()){fe=!0,t.btn&&(t.btn.style.display="none"),t.overlay&&K(),i&&!i.paused&&(R=i.currentTime,i.pause(),H=!0),v&&!w&&v.style.display!=="none"&&(v.style.display="none",Z=!0),T&&(T.style.display="none");return}if(fe){if(fe=!1,T&&!D&&t.combo&&(T.style.display=""),t.btn){const o=Me||localStorage.getItem("szfyHideSidebar")==="1";t.btn.style.display=o?"none":""}me()||(H&&(H=!1,i&&!k&&t.audio&&i.play().then(()=>{ee(!0)}).catch(()=>{be()})),Z&&(Z=!1,v&&!w&&t.visual&&(v.style.display="")))}},0))}["pushState","replaceState"].forEach(e=>{const o=window.history&&window.history[e];typeof o=="function"&&(window.history[e]=function(){const n=o.apply(this,arguments);return Se(),n})}),window.addEventListener("popstate",Se),window.addEventListener("hashchange",Se),Se()})();
