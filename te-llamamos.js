/* «Te llamamos»: para quien prefiere que le llamen en vez de escribir por WhatsApp.
   Cualquier botón con data-llamamos="<sitio>" abre el formulario. Los datos llegan por correo a
   info@bobeconstrucciones.es a través de FormSubmit (formsubmit.co). Si el envío falla, se ofrece
   mandarlo por WhatsApp para no perder el contacto. Cada apertura y envío se cuenta en GoatCounter. */
(function () {
  var CORREO = "e12438b70aa916fd975dc5d51831f5c2"; // alias de FormSubmit para info@bobeconstrucciones.es (no se ve el correo en el código)
  var WHATSAPP = "34616331574";
  var TXT = {
    es: { titulo: "Te llamamos nosotros", p1: "Paso 1 de 2 · ¿Qué necesitas?", p2: "Paso 2 de 2 · ¿Dónde te llamamos?", cambiar: "Cambiar", intro: "Déjanos tu nombre y tu teléfono y te llamamos hoy para darte precio. Sin compromiso.",
      nombre: "Nombre", tel: "Teléfono", pueblo: "Pueblo o ciudad de la obra", pPueblo: "Ej.: Orihuela", ePueblo: "Escribe el pueblo donde es la obra.", que: "¿Qué necesitas?", cuando: "¿Cuándo te viene mejor?",
      ops: ["Insonorizar una pared", "Tabique o dividir una habitación", "Falso techo", "Trasdosado o pared fría", "Otro trabajo"],
      horas: ["Cuando sea", "Por la mañana", "Por la tarde"],
      plazo: "¿Para cuándo quieres la obra?", elige: "Elige una opción", ePlazo: "Dinos para cuándo quieres la obra.",
      plazos: ["Lo antes posible", "Este mes", "En 1–3 meses", "Más adelante", "Solo estoy mirando precios"],
      priv: "Acepto que BOBE Construcciones use estos datos solo para llamarme sobre este presupuesto.",
      enviar: "Llamadme", enviando: "Enviando…", ok: "¡Recibido! Te llamamos hoy o, como muy tarde, mañana por la mañana.",
      eNombre: "Escribe tu nombre.", eTel: "Escribe un teléfono de al menos 9 cifras.", ePriv: "Marca la casilla para que podamos llamarte.",
      fallo: "No se ha podido enviar. Mándanoslo por WhatsApp con un clic:", waBtn: "Enviar por WhatsApp", cerrar: "Cerrar",
      waMsg: function (d) { return "Hola, prefiero que me llaméis. Soy " + d.nombre + ", mi teléfono es " + d.telefono + ". La obra es en " + d.pueblo + ". Me interesa: " + d.que + " (" + d.cuando.toLowerCase() + ")."; } },
    en: { titulo: "We'll call you", p1: "Step 1 of 2 · What do you need?", p2: "Step 2 of 2 · Where do we call you?", cambiar: "Change", intro: "Leave your name and phone number and we'll call you today with a price. No commitment.",
      nombre: "Name", tel: "Phone", pueblo: "Town where the job is", pPueblo: "E.g. Torrevieja", ePueblo: "Please enter the town where the job is.", que: "What do you need?", cuando: "Best time to call",
      ops: ["Soundproof a wall", "Partition / split a room", "False ceiling", "Wall lining / cold wall", "Other job"],
      horas: ["Any time", "Morning", "Afternoon"],
      plazo: "When do you want the work done?", elige: "Choose an option", ePlazo: "Please tell us when you want the work done.",
      plazos: ["As soon as possible", "This month", "In 1–3 months", "Later on", "Just checking prices"],
      priv: "I agree that BOBE Construcciones uses this data only to call me about this quote.",
      enviar: "Call me", enviando: "Sending…", ok: "Got it! We'll call you today or, at the latest, tomorrow morning.",
      eNombre: "Please enter your name.", eTel: "Please enter a phone number with at least 9 digits.", ePriv: "Please tick the box so we can call you.",
      fallo: "It couldn't be sent. Send it on WhatsApp with one tap:", waBtn: "Send on WhatsApp", cerrar: "Close",
      waMsg: function (d) { return "Hello, I'd prefer you to call me. I'm " + d.nombre + ", my phone is " + d.telefono + ". The job is in " + d.pueblo + ". I'm interested in: " + d.que + " (" + d.cuando.toLowerCase() + ")."; } },
    de: { titulo: "Wir rufen Sie an", p1: "Schritt 1 von 2 · Was brauchen Sie?", p2: "Schritt 2 von 2 · Wo erreichen wir Sie?", cambiar: "Ändern", intro: "Hinterlassen Sie Namen und Telefonnummer, wir rufen Sie heute mit einem Preis an. Unverbindlich.",
      nombre: "Name", tel: "Telefon", pueblo: "Ort der Baustelle", pPueblo: "z. B. Torrevieja", ePueblo: "Bitte geben Sie den Ort der Baustelle ein.", que: "Was brauchen Sie?", cuando: "Wann passt es Ihnen?",
      ops: ["Wand schalldämmen", "Trennwand / Raum teilen", "Abgehängte Decke", "Vorsatzschale / kalte Wand", "Andere Arbeit"],
      horas: ["Egal wann", "Vormittags", "Nachmittags"],
      plazo: "Wann soll die Arbeit gemacht werden?", elige: "Bitte wählen", ePlazo: "Bitte sagen Sie uns, wann die Arbeit gemacht werden soll.",
      plazos: ["So bald wie möglich", "Diesen Monat", "In 1–3 Monaten", "Später", "Ich vergleiche nur Preise"],
      priv: "Ich bin einverstanden, dass BOBE Construcciones diese Daten nur verwendet, um mich zu diesem Angebot anzurufen.",
      enviar: "Rufen Sie mich an", enviando: "Wird gesendet…", ok: "Erhalten! Wir rufen Sie heute oder spätestens morgen Vormittag an.",
      eNombre: "Bitte geben Sie Ihren Namen ein.", eTel: "Bitte geben Sie eine Telefonnummer mit mindestens 9 Ziffern ein.", ePriv: "Bitte setzen Sie das Häkchen, damit wir Sie anrufen können.",
      fallo: "Das Senden hat nicht geklappt. Schicken Sie es mit einem Tipp per WhatsApp:", waBtn: "Per WhatsApp senden", cerrar: "Schließen",
      waMsg: function (d) { return "Hallo, bitte rufen Sie mich an. Ich bin " + d.nombre + ", meine Nummer ist " + d.telefono + ". Die Baustelle ist in " + d.pueblo + ". Es geht um: " + d.que + " (" + d.cuando.toLowerCase() + ")."; } }
  };
  // Copia cada contacto en la hoja «Seguimiento clientes BOBE» (Google Apps Script). No bloquea el envío por correo.
  var HOJA = "https://script.google.com/macros/s/AKfycbyTigTmE-wH5C5MKXoIMNX2CN9etIPhO4oWreJqJ3Zuo2Nbz_IS7Z5wyc_eUWUwDAfn/exec", HOJA_K = "bobe_8NJBB0w1v6iGhOcw";
  window.bobeHoja = function (d) {
    try { d.k = HOJA_K; fetch(HOJA, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(d), keepalive: true }); } catch (e) {}
  };
  var lang = function () { var l = (document.documentElement.lang || "es").slice(0, 2); return TXT[l] ? l : "es"; };
  var contar = function (ruta, titulo) {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: ruta, title: titulo, event: true }); } catch (e) {}
  };
  // Google Ads: cuando tengas las etiquetas de conversión (AW-XXXX/YYYY), ponlas aquí.
  var ADS = { formulario: "AW-18580271829/gn7tCKb0hLodENXl4ZtF", whatsapp: "AW-18580271829/sX4sCOzrjrodENXl4ZtF", llamada: "AW-18580271829/NZEzCNinhrsdENXl4ZtF" };
  var ads = function (tipo, evento) {
    try { if (typeof window.fbq === "function") window.fbq("track", tipo === "formulario" ? "Lead" : "Contact", { metodo: tipo }); } catch (e) {}
    try {
      if (typeof window.gtag !== "function") return;
      window.gtag("event", evento, { metodo: tipo });
      if (ADS[tipo]) window.gtag("event", "conversion", { send_to: ADS[tipo] });
    } catch (e) {}
  };
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var h = a.getAttribute("href") || "";
    if (/wa\.me\/|api\.whatsapp\.com/.test(h)) ads("whatsapp", "contacto_whatsapp");
    else if (/^tel:/.test(h)) ads("llamada", "contacto_llamada");
  }, true);
  // WhatsApp: si el mensaje no pide fotos, se añade «La obra es en: … Os mando unas fotos» para que escriban con datos.
  function prepararWhatsApp() {
    if (lang() !== "es") return;
    var enPueblo = /^\/(reformas-)?pladur-/.test(location.pathname);
    document.querySelectorAll('a[href*="wa.me/' + WHATSAPP + '"]').forEach(function (a) {
      try {
        var h = a.getAttribute("href"), m = h.match(/[?&]text=([^&]*)/);
        var t = m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : "Hola, quiero precio para un trabajo de pladur.";
        if (!/foto|dosier|plano/i.test(t)) t = t.replace(/\s+$/, "") + (enPueblo ? " Os mando unas fotos:" : " La obra es en: \nOs mando unas fotos:");
        a.setAttribute("href", "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(t));
      } catch (e) {}
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", prepararWhatsApp); else prepararWhatsApp();
  var pagina = function () { return location.pathname.replace(/\/$/, "") || "/"; };

  var css = document.createElement("style");
  css.textContent =
    ".ll-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:0 20px;border-radius:999px;" +
    "font-family:inherit;font-weight:700;font-size:1rem;line-height:1;cursor:pointer;border:2px solid currentColor;background:transparent;color:var(--ink,#14181B)}" +
    ".ll-btn:hover{background:rgba(0,0,0,.05)}.ll-btn.ll-claro{color:#fff}.ll-btn.ll-claro:hover{background:rgba(255,255,255,.12)}" +
    ".ll-btn svg{flex:none}.barra .ll-btn{min-height:52px;padding:0 14px;font-size:.92rem;background:#fff;white-space:nowrap;border-width:2px}" +
    ".barra:has(.ll-btn){grid-template-columns:1fr auto;gap:8px}.barra:has(.ll-btn):has(.tel-btn){grid-template-columns:1fr auto auto}" +
    ".final .ll-btn{width:100%}" +
    ".ll-fondo{position:fixed;inset:0;z-index:1000;background:rgba(20,24,27,.55);display:grid;place-items:center;padding:16px}" +
    ".ll-fondo[hidden]{display:none}.ll-caja{position:relative;background:#fff;color:var(--ink,#14181B);border-radius:22px;padding:26px 22px 20px;" +
    "width:min(440px,100%);max-height:calc(100vh - 32px);overflow:auto;box-shadow:0 20px 60px rgba(0,0,0,.25);font-family:var(--f-body,inherit)}" +
    ".ll-caja h2{margin:0 0 6px;font:900 1.5rem/1.15 var(--f-display,inherit)}.ll-caja>p{margin:0 0 16px;color:var(--muted,#535C63)}" +
    ".ll-x{position:absolute;top:8px;right:10px;background:none;border:0;font-size:22px;line-height:1;cursor:pointer;color:var(--muted,#535C63);padding:8px}" +
    ".ll-f{display:grid;gap:12px}.ll-f label{display:grid;gap:6px;font-weight:700;font-size:.95rem}" +
    ".ll-f input,.ll-f select{font:inherit;padding:12px 14px;border:2px solid var(--line,#E2E6EA);border-radius:12px;background:#fff;color:inherit;width:100%;box-sizing:border-box}" +
    ".ll-f input:focus,.ll-f select:focus{outline:none;border-color:var(--wa,#1E8E4E)}" +
    ".ll-f .ll-check{display:flex;gap:10px;align-items:flex-start;font-weight:600;font-size:.88rem;color:var(--muted,#535C63)}" +
    ".ll-f .ll-check input{width:20px;height:20px;margin:2px 0 0;flex:none;accent-color:var(--wa,#1E8E4E)}" +
    ".ll-enviar{min-height:52px;border:0;border-radius:999px;background:var(--wa,#1E8E4E);color:#fff;font-family:inherit;font-weight:700;font-size:1.05rem;cursor:pointer}" +
    ".ll-enviar:disabled{opacity:.6}.ll-err{margin:0;background:#FDE2E2;color:#9B1C1C;border-radius:12px;padding:10px 14px;font-weight:700}" +
    ".ll-ok{margin:0;background:#DCF3E3;color:#17733F;border-radius:12px;padding:12px 14px;font-weight:700}" +
    ".ll-wa{display:inline-flex;margin-top:10px;min-height:46px;align-items:center;padding:0 18px;border-radius:999px;background:var(--wa,#1E8E4E);color:#fff;font-weight:700;text-decoration:none}" +
    ".ll-paso{margin:0;font-weight:800;font-size:.78rem;letter-spacing:.12em;text-transform:uppercase;color:var(--wa,#1E8E4E)}" +
    ".ll-ops{display:grid;gap:10px}.ll-ops button{font:600 1rem/1.2 inherit;font-family:inherit;text-align:left;padding:14px 16px;border:2px solid var(--line,#E2E6EA);border-radius:12px;background:#fff;color:inherit;cursor:pointer;display:flex;justify-content:space-between;gap:10px}" +
    ".ll-ops button::after{content:\"→\";color:var(--wa,#1E8E4E);font-weight:800}.ll-ops button:hover,.ll-ops button:focus-visible{border-color:var(--wa,#1E8E4E);outline:none;background:#F1F8F3}" +
    ".ll-elegido{display:flex;justify-content:space-between;align-items:center;gap:10px;background:#F1F8F3;border-radius:12px;padding:10px 14px;font-weight:700}" +
    ".ll-elegido button{background:none;border:0;color:var(--wa,#1E8E4E);font:inherit;font-weight:700;text-decoration:underline;cursor:pointer;padding:4px}" +
    ".ll-p1,.ll-p2{display:grid;gap:12px}.ll-p1[hidden],.ll-p2[hidden],.ll-f[hidden],.ll-fin[hidden],.ll-err[hidden]{display:none}.ll-trampa{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}";
  document.head.appendChild(css);

  var fondo, form, desde = "";
  function construir() {
    var t = TXT[lang()];
    fondo = document.createElement("div");
    fondo.className = "ll-fondo"; fondo.hidden = true;
    fondo.setAttribute("role", "dialog"); fondo.setAttribute("aria-modal", "true"); fondo.setAttribute("aria-labelledby", "ll-titulo");
    var opciones = function (lista) { return lista.map(function (o) { return "<option>" + o + "</option>"; }).join(""); };
    fondo.innerHTML =
      '<div class="ll-caja"><button type="button" class="ll-x" aria-label="' + t.cerrar + '">×</button>' +
      '<h2 id="ll-titulo">' + t.titulo + "</h2><p>" + t.intro + "</p>" +
      '<form class="ll-f" novalidate>' +
      '<div class="ll-p1"><p class="ll-paso">' + t.p1 + '</p><div class="ll-ops">' + t.ops.map(function (o, i) { return '<button type="button" data-i="' + i + '">' + o + "</button>"; }).join("") + "</div></div>" +
      '<div class="ll-p2" hidden><p class="ll-paso">' + t.p2 + '</p><div class="ll-elegido"><span></span><button type="button">' + t.cambiar + "</button></div>" +
      '<label>' + t.nombre + '<input name="nombre" autocomplete="name" required></label>' +
      '<label>' + t.tel + '<input name="telefono" type="tel" autocomplete="tel" inputmode="tel" required></label>' +
      '<label>' + t.pueblo + '<input name="pueblo" autocomplete="address-level2" placeholder="' + t.pPueblo + '" required></label>' +
      '<select name="que" hidden aria-hidden="true" tabindex="-1">' + opciones(t.ops) + "</select>" +
      '<label>' + t.plazo + '<select name="plazo" required><option value="">' + t.elige + "</option>" + opciones(t.plazos) + "</select></label>" +
      '<label>' + t.cuando + '<select name="cuando">' + opciones(t.horas) + "</select></label>" +
      '<div class="ll-trampa" aria-hidden="true"><label>No rellenar<input name="_honey" tabindex="-1" autocomplete="off"></label></div>' +
      '<label class="ll-check"><input type="checkbox" name="privacidad"><span>' + t.priv + "</span></label>" +
      '<p class="ll-err" hidden></p>' +
      '<button type="submit" class="ll-enviar">' + t.enviar + "</button></div></form>" +
      '<div class="ll-fin" hidden></div></div>';
    document.body.appendChild(fondo);
    form = fondo.querySelector("form");
    fondo.querySelector(".ll-x").onclick = cerrar;
    fondo.addEventListener("click", function (e) { if (e.target === fondo) cerrar(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !fondo.hidden) cerrar(); });
    form.addEventListener("submit", enviar);
    fondo.querySelectorAll(".ll-ops button").forEach(function (b) {
      b.addEventListener("click", function () { form.elements.que.selectedIndex = +b.dataset.i; paso(2); });
    });
    fondo.querySelector(".ll-elegido button").addEventListener("click", function () { paso(1); });
  }
  function paso(n) {
    var p1 = fondo.querySelector(".ll-p1"), p2 = fondo.querySelector(".ll-p2");
    p1.hidden = n !== 1; p2.hidden = n !== 2;
    if (n === 2) {
      fondo.querySelector(".ll-elegido span").textContent = form.elements.que.value;
      setTimeout(function () { form.elements.nombre.focus(); }, 50);
    } else { setTimeout(function () { var b = p1.querySelector("button"); if (b) b.focus(); }, 50); }
  }
  function abrir(sitio, servicio) {
    if (!fondo) construir();
    desde = sitio || "";
    var elegido = false;
    if (servicio) { var s = form.elements.que; for (var i = 0; i < s.options.length; i++) if (s.options[i].text.toLowerCase().indexOf(servicio) > -1) { s.selectedIndex = i; elegido = true; } }
    form.hidden = false; fondo.querySelector(".ll-fin").hidden = true; error("");
    fondo.hidden = false;
    paso(elegido ? 2 : 1);
    contar("llamame-abrir/" + desde + pagina(), "Te llamamos · abrir · " + desde);
  }
  function cerrar() { fondo.hidden = true; }
  function error(txt) { var e = form.querySelector(".ll-err"); e.textContent = txt; e.hidden = !txt; }
  function enviar(ev) {
    ev.preventDefault();
    var t = TXT[lang()], f = form.elements;
    var d = { nombre: f.nombre.value.trim(), telefono: f.telefono.value.trim(), pueblo: f.pueblo.value.trim(), que: f.que.value, cuando: f.cuando.value, plazoI: f.plazo.selectedIndex - 1 };
    if (f._honey.value) return;
    if (d.nombre.length < 2) { error(t.eNombre); f.nombre.focus(); return; }
    if (d.telefono.replace(/\D/g, "").length < 9) { error(t.eTel); f.telefono.focus(); return; }
    if (d.pueblo.length < 2) { error(t.ePueblo); f.pueblo.focus(); return; }
    if (d.plazoI < 0) { error(t.ePlazo); f.plazo.focus(); return; }
    if (!f.privacidad.checked) { error(t.ePriv); return; }
    d.plazo = TXT.es.plazos[d.plazoI];
    error("");
    var b = form.querySelector(".ll-enviar"); b.disabled = true; b.textContent = t.enviando;
    window.bobeHoja({ nombre: d.nombre, telefono: d.telefono, localidad: d.pueblo, obra: d.que, cuando: d.plazo, origen: "Web · Te llamamos · " + (desde ? desde + " · " : "") + location.pathname, notas: f.cuando.selectedIndex > 0 ? "Prefiere que le llamen " + TXT.es.horas[f.cuando.selectedIndex].toLowerCase() : "" });
    var cuerpo = { "Nombre": d.nombre, "Teléfono": d.telefono, "Pueblo": d.pueblo, "Qué necesita": d.que, "Para cuándo": d.plazo, "Cuándo llamar": d.cuando,
      "Desde": desde + " · " + location.pathname, "Idioma": lang(),
      _subject: "📞 Te llamamos: " + d.nombre + " · " + d.pueblo + " (" + d.que + ")", _template: "table", _captcha: "false" };
    fetch("https://formsubmit.co/ajax/" + CORREO, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(cuerpo) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || String(j.success) !== "true") throw new Error(j.message || "error"); }); })
      .then(function () {
        contar("llamame-enviado/" + desde + pagina(), "Te llamamos · enviado · " + desde);
        ads("formulario", "generate_lead");
        terminar('<p class="ll-ok">' + t.ok + "</p>");
      })
      .catch(function () {
        contar("llamame-fallo/" + desde + pagina(), "Te llamamos · fallo de envío");
        var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(t.waMsg(d));
        terminar('<p class="ll-err">' + t.fallo + '</p><a class="ll-wa" href="' + url + '" target="_blank" rel="noopener">' + t.waBtn + "</a>");
      })
      .then(function () { b.disabled = false; b.textContent = t.enviar; });
  }
  function terminar(html) {
    form.hidden = true;
    var fin = fondo.querySelector(".ll-fin"); fin.innerHTML = html; fin.hidden = false;
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-llamamos]");
    if (!b) return;
    e.preventDefault();
    abrir(b.getAttribute("data-llamamos"), b.getAttribute("data-servicio"));
  });
})();
