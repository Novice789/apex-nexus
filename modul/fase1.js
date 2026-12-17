"use strict";
/* APEX NEXUS Fase 1 Super-App: APEX CAD dimuat malas sebagai modul.
   Cangkang tetap ringan; modul baru diunduh saat diketuk, lalu di-cache SW. */
(function () {
  var VERSI = "v74";
  function $(id) { return document.getElementById(id); }
  var loaded = {};
  function loadScript(src) {
    if (loaded[src]) return loaded[src];
    loaded[src] = new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = src; s.onload = res;
      s.onerror = function () { delete loaded[src]; rej(new Error("Gagal memuat " + src)); };
      document.head.appendChild(s);
    });
    return loaded[src];
  }
  /* Adapter PostgREST minimal menyerupai supabase-js untuk modul CAD.
     Identitas selalu JWT sesi APEX; RLS server yang memutuskan. */
  function sbAdapter() {
    function builder(table) {
      var q = { table: table, method: "GET", filters: [], body: null, prefer: null, single: false };
      var b = {
        select: function () { return b; },
        insert: function (rows) { q.method = "POST"; q.body = rows; q.prefer = "return=representation"; return b; },
        upsert: function (rows) { q.method = "POST"; q.body = rows; q.prefer = "resolution=merge-duplicates,return=representation"; return b; },
        update: function (vals) { q.method = "PATCH"; q.body = vals; q.prefer = "return=representation"; return b; },
        delete: function () { q.method = "DELETE"; q.prefer = "return=representation"; return b; },
        eq: function (c, v) { q.filters.push(c + "=eq." + encodeURIComponent(v)); return b; },
        is: function (c, v) { q.filters.push(c + "=is." + encodeURIComponent(v)); return b; },
        gt: function (c, v) { q.filters.push(c + "=gt." + encodeURIComponent(v)); return b; },
        order: function (c, o) { q.filters.push("order=" + c + "." + (o && o.ascending === false ? "desc" : "asc")); return b; },
        limit: function (n) { q.filters.push("limit=" + n); return b; },
        single: function () { q.single = true; return b; },
        maybeSingle: function () { q.single = true; return b; },
        then: function (res, rej) {
          var path = "/rest/v1/" + q.table + (q.filters.length ? "?" + q.filters.join("&") : "");
          return window.api(path, { method: q.method, body: q.body, prefer: q.prefer }).then(function (data) {
            res({ data: q.single ? (Array.isArray(data) ? data[0] || null : data) : data, error: null });
          }).catch(function (e) { res({ data: null, error: e }); });
        }
      };
      return b;
    }
    return {
      from: builder,
      auth: { getUser: function () {
        var s = window.session && window.session();
        return Promise.resolve({ data: { user: s && s.user ? s.user : null }, error: null });
      } }
    };
  }
  function opts() {
    var s = window.session && window.session();
    return { sb: sbAdapter(), api: window.api, session: s,
      userId: s && s.user ? s.user.id : null,
      email: s && s.user ? s.user.email : null };
  }
  var mounted = {};
  function ensureView(id, title) {
    var v = $(id);
    if (v) return v;
    v = document.createElement("main");
    v.id = id; v.className = "wrap hidden";
    v.innerHTML = '<div id="' + id + '-host"><p class="muted small">Memuat ' + title + '…</p></div>';
    $("screen-app").appendChild(v);
    return v;
  }
  function showOnly(id) {
    ["dash","tasks","archives","files","projects","events","mesin","injection","injdetail","kepala","cad"]
      .forEach(function (x) { var el = $("view-" + x); if (el) el.classList.toggle("hidden", x !== id); });
    document.querySelectorAll("#tabs button").forEach(function (b) {
      b.classList.toggle("on", b.dataset.view === id);
    });
    document.body.classList.remove("chatmode");
    var top = $("appTopbar"); if (top) top.classList.remove("hidden");
    if (window.closeSidebar) window.closeSidebar();
    window.scrollTo(0, 0);
  }
  function openCad() {
    ensureView("view-cad", "APEX CAD"); showOnly("cad");
    if (mounted.cad) return;
    (window.ApexCAD?Promise.resolve():loadScript("modul/apex-cad.js?v=80")).then(function () {
      mounted.cad = true;
      window.ApexCAD.mount($("view-cad-host"), opts());
    }).catch(function (e) {
      $("view-cad-host").innerHTML = '<div class="card"><b>APEX CAD belum termuat.</b>' +
        '<div class="small muted">' + e.message + ' Perlu internet sekali untuk unduhan pertama; sesudah itu offline.</div></div>';
    });
  }
  window.openApexCad = openCad;

  function init() {
    /* Sidebar: tambah APEX CAD sesudah Mesin. */
    var tabs = $("tabs");
    if (tabs && !$("tabCad")) {
      var bc = document.createElement("button");
      bc.id = "tabCad"; bc.dataset.view = "cad";
      bc.innerHTML = '<span class="ic">📐</span>APEX CAD';
      bc.addEventListener("click", openCad);
      var mesinBtn = tabs.querySelector('[data-view="mesin"]');
      if (mesinBtn && mesinBtn.nextSibling) tabs.insertBefore(bc, mesinBtn.nextSibling);
      else tabs.appendChild(bc);
    }
    /* Ubin dashboard APEX CAD. */
    var dash = $("view-dash");
    if (dash && !$("dashCad")) {
      var t = document.createElement("button");
      t.id = "dashCad"; t.className = "card dash-tile";
      t.style.cssText = "width:100%;margin-top:.8rem";
      t.innerHTML = '<b>📐 APEX CAD</b><div class="small muted">Gambar 2D/3D manual, wizard rumah, Foto ke 3D. Jalan offline.</div>';
      t.addEventListener("click", openCad);
      dash.appendChild(t);
    }
    /* Kartu mesin CAD bisa diketuk; persen jujur terbaru. */
    function wireCards() {
      document.querySelectorAll("#mesinTiles > .card").forEach(function (c) {
        var name = (c.querySelector("b") || {}).textContent || "";
        if (name === "APEX CAD" && !c.dataset.f1) {
          c.dataset.f1 = "1"; c.style.cursor = "pointer";
          c.innerHTML = c.innerHTML.replace("±91,4%", "±93,3%")
            .replace("Foto ke 3D arsitektur dan CAD. Via tugas.",
                     "Manual, wizard rumah, Foto ke 3D. Ketuk untuk membuka.");
          c.addEventListener("click", openCad);
        }
      });
    }
    wireCards();
    var tiles = $("mesinTiles");
    if (tiles && window.MutationObserver) new MutationObserver(wireCards).observe(tiles, { childList: true });
    /* Penanda versi + offline. */
    var foot = document.querySelector(".side-foot");
    if (foot && !$("f1Ver")) {
      var v = document.createElement("div");
      v.id = "f1Ver"; v.className = "small muted"; v.style.cssText = "text-align:center;margin-top:.5rem";
      v.innerHTML = "APEX NEXUS " + VERSI + ' · <span id="f1Net">' +
        (navigator.onLine ? "online" : "offline") + "</span>";
      foot.appendChild(v);
    }
    function net() { var n = $("f1Net"); if (n) n.textContent = navigator.onLine ? "online" : "offline"; }
    window.addEventListener("online", net); window.addEventListener("offline", net);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
