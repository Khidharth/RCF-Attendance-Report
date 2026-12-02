// ======================================================================================
// RCF WhatsApp group card
// Shows a small "Join the family of God" card with a WhatsApp button under a success message.
//   RCFWhatsApp.mount(element, "register")  -> after registration (shown every time)
//   RCFWhatsApp.mount(element, "checkin")   -> after marking present (hidden for 7 days once the
//                                              person has tapped the join button on this phone)
// The group link lives in ONE place: WHATSAPP_URL in supabase-config.js (this file has the same
// link built in as a fallback). Put "" there to switch the card off everywhere.
// ======================================================================================
(function () {
  "use strict";
  var DEFAULT_URL = "https://chat.whatsapp.com/LM1HbcGY2GfCtHUtAPkUW9?s=cl&p=a&iam=2";
  var KEY = "rcf-wa-tapped", HIDE_DAYS = 7;

  function groupUrl() {
    var c = window.RCF_CONFIG || {};
    return typeof c.WHATSAPP_URL === "string" ? c.WHATSAPP_URL.trim() : DEFAULT_URL;
  }
  function tappedRecently() {
    try { var t = Number(localStorage.getItem(KEY)); return !!t && Date.now() - t < HIDE_DAYS * 86400000; }
    catch (e) { return false; }
  }
  function rememberTap() { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} }

  function addStyles() {
    if (document.getElementById("rcf-wa-style")) return;
    var s = document.createElement("style");
    s.id = "rcf-wa-style";
    s.textContent =
      ".rcf-wa{margin:20px auto 0;max-width:420px;padding:14px 16px;text-align:left;border:1px solid var(--border,#d9d4c7);border-radius:12px;background:var(--surface-2,#efece4)}" +
      ".rcf-wa .rcf-wa-title{margin:0 0 2px;font-size:1rem;font-weight:600;line-height:1.3;color:var(--text,#1d2733)}" +
      ".rcf-wa .rcf-wa-text{margin:0 0 12px;font-size:.92rem;line-height:1.45;color:var(--text-muted,#5a6675)}" +
      ".rcf-wa .rcf-wa-btn{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 16px;border-radius:10px;background:#0E7C6B;color:#fff;font:inherit;font-weight:600;text-decoration:none}" +
      ".rcf-wa .rcf-wa-btn:hover{background:#0b6556}" +
      ".rcf-wa .rcf-wa-btn:focus-visible{outline:3px solid var(--focus,#0E7C6B);outline-offset:2px}" +
      ".rcf-wa .rcf-wa-btn svg{flex:none}";
    document.head.appendChild(s);
  }

  var TEXT = {
    register: { title: "Join the family of God", text: "Join our WhatsApp group for updates and more information about RCF." },
    checkin:  { title: "Join the family of God on WhatsApp", text: "Stay connected for updates and more information about RCF." }
  };

  function mount(target, kind) {
    if (!target) return null;
    var old = target.querySelector(".rcf-wa");          // never leave an old card behind
    if (old) old.parentNode.removeChild(old);
    var url = groupUrl();
    kind = kind === "checkin" ? "checkin" : "register";
    if (!/^https:\/\//i.test(url)) return null;          // no link set = no card
    if (kind === "checkin" && tappedRecently()) return null;
    addStyles();

    var card = document.createElement("div");
    card.className = "rcf-wa";
    var title = document.createElement("p"); title.className = "rcf-wa-title"; title.textContent = TEXT[kind].title;
    var text = document.createElement("p"); text.className = "rcf-wa-text"; text.textContent = TEXT[kind].text;
    var a = document.createElement("a");
    a.className = "rcf-wa-btn"; a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5z"/></svg>';
    a.appendChild(document.createTextNode("Join our WhatsApp group"));
    a.addEventListener("click", rememberTap);   // any tap hides the check-in card on this phone for 7 days
    card.appendChild(title); card.appendChild(text); card.appendChild(a);
    target.appendChild(card);
    return card;
  }

  window.RCFWhatsApp = { mount: mount };
})();
