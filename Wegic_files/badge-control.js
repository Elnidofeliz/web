var WegicBadgeControl=(()=>{var r="wegic-branding-badge",c="wegic-badge",a="wegic-badge-styles",m="https://cdn.wegic.ai/static/logo.svg",_="Made in Wegic",u="https://wegic.ai",E=`
.wegic-badge {
  position: fixed;
  bottom: 20px;
  right: 20px;
  border-radius: 12px;
  padding: 8px 14px;
  background: rgba(255, 255, 255, 1);
  box-shadow:
    0px 0px 0px 1px rgba(0, 0, 0, 0.05),
    0px 4px 6px rgba(0, 0, 0, 0.06);
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0px;
  color: rgba(36, 36, 36, 1);
  transition: all 0.3s;
  font-family:
    ui-sans-serif,
    system-ui,
    -apple-system,
    blinkmacsystemfont,
    'Segoe UI',
    roboto,
    'Helvetica Neue',
    arial,
    'Noto Sans',
    sans-serif,
    'Apple Color Emoji',
    'Segoe UI Emoji',
    'Segoe UI Symbol',
    'Noto Color Emoji';
  z-index: 9999;
  cursor: pointer;
}

.wegic-badge:hover {
  background: rgba(245, 245, 245, 1);
}

.wegic-badge:active {
  background: rgba(242, 242, 242, 1);
  box-shadow: 0px 0px 0px 1px rgba(0, 0, 0, 0.05);
}

.wegic-badge:focus {
  outline: 2px solid rgba(59, 130, 246, 0.5);
  outline-offset: 2px;
}

.wegic-badge:focus:not(:focus-visible) {
  outline: none;
}

.wegic-badge img {
  min-width: 20px;
  min-height: 20px;
  width: 20px;
  height: 20px;
  pointer-events: none;
}

.wegic-badge span {
  user-select: none;
}
`;function w(t){var e;if(t.getElementById(a))return;let n=t.createElement("style");n.id=a,n.textContent=E,(e=t.head)==null||e.appendChild(n)}function B(t,n){w(t);let e=t.createElement("div");e.id=r,e.className=c,e.setAttribute("role","link"),e.setAttribute("tabindex","0"),e.setAttribute("aria-label","Visit Wegic website");let d=n.badgeUrl||m,g=n.text||_,o=n.linkUrl||u,l=()=>window.open(o,"_blank","noopener,noreferrer");e.addEventListener("click",l),e.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),l())});let i=t.createElement("img");i.src=d,i.alt="Wegic",i.loading="lazy";let p=t.createElement("span");return p.textContent=g,e.appendChild(i),e.appendChild(p),e}function x(t,n){let e=t.getElementById(r);return!e&&t.body&&(e=B(t,n),t.body.appendChild(e)),e&&(e.style.display=n.visible?"flex":"none"),e}function b(t){var n,e;(n=t.getElementById(r))==null||n.remove(),(e=t.getElementById(a))==null||e.remove()}function f(t=document){if(typeof window=="undefined"||!t)return;if(window.__WEGIC_BADGE_CONTROL_UNMOUNT__)return window.__WEGIC_BADGE_CONTROL_UNMOUNT__;let n=window.location.hostname,e=n.includes(".e2b.app"),d=n.includes("pre.wegic.");x(t,{visible:!e&&!d});let o=()=>{b(t),delete window.__WEGIC_BADGE_CONTROL_UNMOUNT__};return window.__WEGIC_BADGE_CONTROL_UNMOUNT__=o,o}(async()=>(document.readyState==="loading"&&await new Promise(t=>{document.addEventListener("DOMContentLoaded",()=>t(),{once:!0})}),f()))();})();
//# sourceMappingURL=badge-control.js.map