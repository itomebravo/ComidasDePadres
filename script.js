(function () {
  "use strict";
  var Q = window.QUEDADA;
  var TZ = "Europe/Madrid";
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Imágenes con fallback a emoji ---------- */
  function fallbackImg(img) {
    var emoji = img.getAttribute("data-fallback") || "📺";
    var div = document.createElement("div");
    div.className = "fallback";
    div.textContent = emoji;
    img.replaceWith(div);
  }
  function wireImg(img) {
    if (img.complete && img.naturalWidth === 0) fallbackImg(img);
    else img.addEventListener("error", function () { fallbackImg(img); });
  }
  document.querySelectorAll("img[data-fallback]").forEach(wireImg);

  /* ---------- Datos fijos ---------- */
  var reserva = new Date(Q.reserva);
  var inicioPrevio = new Date(reserva.getTime() - 60 * 60 * 1000);       // 1 h antes
  var inicioDespues = new Date(reserva.getTime() + 165 * 60 * 1000);     // 2h45 después
  var finDia = new Date(reserva.getTime() + 9 * 60 * 60 * 1000);         // ~23:45

  var fechaLarga = new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long", timeZone: TZ }).format(reserva);
  $("fechaLarga").textContent = fechaLarga;
  $("edicion").textContent = Q.edicion;

  $("previoHora").textContent = Q.previo.hora;
  $("previoLugar").textContent = Q.previo.lugar;
  $("previoNota").textContent = Q.previo.nota;
  $("restHora").textContent = Q.restaurante.hora;
  $("restNombre").textContent = Q.restaurante.nombre;
  $("restMapa").href = Q.restaurante.mapa;
  if (Q.restaurante.nota) $("restNota").textContent = Q.restaurante.nota;
  $("corrLugar").textContent = "Puerta de " + Q.restaurante.nombre + " · " + (Q.restaurante.ciudad || "Santander");
  $("despuesLugar").textContent = Q.despues.lugar;
  $("despuesNota").textContent = Q.despues.nota;

  /* ---------- Fichas ---------- */
  var fichas = $("fichas");
  Q.parejas.forEach(function (p) {
    var art = document.createElement("article");
    art.className = "ficha";
    art.innerHTML =
      '<div class="ficha-img"><img alt="" loading="lazy"></div>' +
      '<div class="ficha-body">' +
        "<h3></h3><p class=\"alias\"></p>" +
        "<dl>" +
          "<dt>Especialidad</dt><dd class=\"esp\"></dd>" +
          "<dt>Frase típica</dt><dd class=\"fra\"></dd>" +
          "<dt>Riesgo de irse pronto</dt><dd><div class=\"riesgo\"><i></i></div></dd>" +
        "</dl>" +
        "<p class=\"alerta\" hidden></p>" +
      "</div>";
    var img = art.querySelector("img");
    img.alt = "Caricatura de " + p.nombres;
    img.setAttribute("data-fallback", p.emoji || "🙂");
    img.src = p.imagen;
    art.querySelector("h3").textContent = p.nombres;
    if (p.nuevo) {
      art.classList.add("nueva");
      var badge = document.createElement("span");
      badge.className = "badge-nuevo";
      badge.textContent = "NUEVO FICHAJE";
      art.querySelector("h3").appendChild(badge);
    }
    art.querySelector(".alias").textContent = p.alias;
    art.querySelector(".esp").textContent = p.especialidad;
    art.querySelector(".fra").textContent = p.frase;
    if (p.alerta) {
      var al = art.querySelector(".alerta");
      var lista = Array.isArray(p.alerta) ? p.alerta : [p.alerta];
      lista.forEach(function (txt, i) {
        var nodo = i === 0 ? al : al.parentNode.appendChild(document.createElement("p"));
        nodo.className = "alerta";
        nodo.textContent = "⚠️ " + txt;
        nodo.hidden = false;
      });
    }
    var bar = art.querySelector(".riesgo i");
    bar.style.width = (p.riesgoFuga || 0) + "%";
    art.querySelector(".riesgo").title = (p.riesgoFuga || 0) + "%";
    fichas.appendChild(art);
    wireImg(img);
  });

  /* ---------- Ticker ---------- */
  var ticker = $("ticker");
  var items = Q.titulares.map(function (t) { return "<span></span>"; }).join("");
  ticker.innerHTML = items + items; // duplicado para bucle continuo
  ticker.querySelectorAll("span").forEach(function (s, i) {
    s.textContent = Q.titulares[i % Q.titulares.length];
  });
  requestAnimationFrame(function () {
    var px = ticker.scrollWidth / 2;
    ticker.style.animationDuration = Math.max(30, px / 70) + "s";
  });

  /* ---------- Hemeroteca ---------- */
  var hem = $("hemerotecaList");
  if (!Q.hemeroteca || !Q.hemeroteca.length) {
    hem.innerHTML = '<div class="hem-vacia">📼 Archivo en proceso de digitalización. Las crónicas se publicarán cuando los protagonistas recuperen la memoria.</div>';
  } else {
    Q.hemeroteca.slice().sort(function (a, b) { return a.fecha < b.fecha ? 1 : -1; }).forEach(function (h) {
      var d = document.createElement("div");
      d.className = "hem-item";
      var t = document.createElement("time");
      t.textContent = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", year: "numeric" }).format(new Date(h.fecha + "T12:00:00"));
      var s = document.createElement("div");
      s.innerHTML = "<strong></strong> — <span></span>";
      s.querySelector("strong").textContent = h.sitio;
      s.querySelector("span").textContent = h.titular;
      d.appendChild(t); d.appendChild(s);
      hem.appendChild(d);
    });
  }

  /* ---------- Reloj, cuenta atrás y estado ---------- */
  var clockFmt = new Intl.DateTimeFormat("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: TZ });
  var pad = function (n) { return String(n).padStart(2, "0"); };
  var fases = document.querySelectorAll(".fase");
  var luces = document.querySelectorAll(".luz");

  function setSemaforo(color, titulo, texto, tituloColor) {
    luces.forEach(function (l) { l.classList.toggle("on", l.classList.contains(color)); });
    $("estadoTitulo").textContent = titulo;
    $("estadoTitulo").style.color = tituloColor;
    $("estadoTexto").textContent = texto;
  }

  function faseActual(now) {
    if (now < inicioPrevio) return "antes";
    if (now < reserva) return "previo";
    if (now < inicioDespues) return "comida";
    if (now < finDia) return "despues";
    return "fin";
  }

  var ultimaFase = null;
  function tick() {
    var now = new Date();
    $("clock").textContent = clockFmt.format(now);

    // Cuenta atrás hasta la reserva
    var diff = reserva - now;
    var cd = $("countdown");
    if (diff > 0) {
      var s = Math.floor(diff / 1000);
      $("cdD").textContent = Math.floor(s / 86400);
      $("cdH").textContent = pad(Math.floor(s % 86400 / 3600));
      $("cdM").textContent = pad(Math.floor(s % 3600 / 60));
      $("cdS").textContent = pad(s % 60);
    }

    var f = faseActual(now);
    if (f === ultimaFase) return;
    ultimaFase = f;

    var orden = ["previo", "comida", "despues"];
    fases.forEach(function (el) {
      var nombre = el.getAttribute("data-fase");
      el.classList.toggle("activa", nombre === f);
      el.classList.toggle("pasada", f === "fin" || orden.indexOf(nombre) < orden.indexOf(f) && orden.indexOf(f) > -1);
    });

    var bt = $("breakingText");
    if (f === "antes") {
      bt.textContent = "Diez padres planean escapar de sus hijos durante una tarde entera";
      setSemaforo("ambar", "EN ESPERA", "Los menores siguen en sus domicilios habituales. Entrega a los abuelos prevista para el día de autos.", "#ffb000");
    } else if (f === "previo") {
      bt.textContent = "Los primeros fugados ya han sido vistos con una caña en la mano";
      $("cdLabel").textContent = "La reserva es en";
      setSemaforo("verde", "TODO EN ORDEN", "Los menores se encuentran bajo custodia de los abuelos. Último parte: merendando.", "#2ecc71");
    } else if (f === "comida") {
      cd.classList.add("done");
      $("cdLabel").textContent = "🍽️ Comida en curso. Se ruega no molestar.";
      bt.textContent = "Confirmado: los padres ya están sentados en " + Q.restaurante.nombre + " y nadie les ha pedido agua";
      setSemaforo("verde", "TODO EN ORDEN", "Los abuelos informan de que «se están portando muy bien». Fuentes independientes no lo confirman.", "#2ecc71");
    } else if (f === "despues") {
      cd.classList.add("done");
      $("cdLabel").textContent = "🍸 Fase de prórroga activada. Duración: desconocida.";
      bt.textContent = "La sobremesa entra en su fase más crítica: alguien ha dicho «una y nos vamos»";
      setSemaforo("ambar", "VIGILANCIA", "Los abuelos han empezado a preguntar «a qué hora pensáis venir». Se recomienda no leer el WhatsApp.", "#ffb000");
    } else {
      cd.classList.add("done");
      $("cdLabel").textContent = "📼 Fin de la emisión. Gracias por su audiencia.";
      bt.textContent = "Fin de la emisión: los menores han sido devueltos a sus legítimos propietarios";
      setSemaforo("roja", "MENORES DE VUELTA", "La operación ha concluido. Los niños han regresado con energía renovada. Los padres, no tanto.", "#ff3b30");
    }
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- Barras animadas (probabilidades y sondeo) ---------- */
  document.querySelectorAll(".probs, .partidos").forEach(function (el) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (e) { if (e.isIntersecting) { el.classList.add("visible"); obs.disconnect(); } });
      }, { threshold: 0.3 }).observe(el);
    } else { el.classList.add("visible"); }
  });

  /* ---------- La llamada ---------- */
  var L = Q.llamada || {};
  if (L.victima) $("llVictima").textContent = L.victima;
  if (L.autor) $("llAutor").textContent = L.autor;
  if (L.complices) $("llComplices").textContent = L.complices;
  if (L.quienLlama) { $("llQuien").textContent = L.quienLlama; $("callName").textContent = L.quienLlama; }

  var call = $("call");
  var respuestas = {
    contestar: "Has contestado. Al otro lado solo se oyen risas y a alguien diciendo «¡que se lo ha creído otra vez!».",
    rechazar: "Has colgado a tu pareja. Error estratégico: ahora sí que tienes un problema. (Tranquilo, tampoco era ella.)"
  };
  function abrirLlamada() {
    $("callRing").hidden = false;
    $("callResult").hidden = true;
    call.hidden = false;
    try { if (navigator.vibrate) navigator.vibrate([400, 200, 400, 200, 400]); } catch (e) {}
    var b = call.querySelector(".contestar"); if (b) b.focus();
  }
  function cerrarLlamada() { call.hidden = true; }
  call.querySelectorAll(".call-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      $("callText").textContent = respuestas[btn.getAttribute("data-accion")];
      $("callFirma").textContent = "Esta llamada es cortesía de " + (L.autor || "Pitu") + " y sus cómplices (" + (L.complices || "toda la mesa").toLowerCase() + ").";
      $("callRing").hidden = true;
      $("callResult").hidden = false;
      $("callClose").focus();
    });
  });
  $("callClose").addEventListener("click", cerrarLlamada);
  $("replayCall").addEventListener("click", abrirLlamada);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !call.hidden) cerrarLlamada(); });

  // Salta sola a los pocos segundos, una vez por visita
  var yaLlamo = false;
  try { yaLlamo = sessionStorage.getItem("nsn-llamada") === "1"; } catch (e) {}
  if (!yaLlamo) {
    setTimeout(function () {
      if ($("modal").hidden) abrirLlamada();
      try { sessionStorage.setItem("nsn-llamada", "1"); } catch (e) {}
    }, 6000);
  }

  /* ---------- Botón de pánico ---------- */
  var mensajes = [
    ["Todo controlado", "Los niños están viendo dibujos. Los abuelos también. Nadie sabe ya quién vigila a quién."],
    ["Sin novedad en el frente", "Han comido todo. Bueno, el postre. Bueno, el postre dos veces."],
    ["Línea ocupada", "La abuela está hablando con la vecina de lo bien que se portan sus nietos. Inténtelo más tarde (mucho más tarde)."],
    ["Mensaje del abuelo", "«Estamos en el parque. Volved cuando queráis, que aquí mandamos nosotros.»"],
    ["Parte oficial", "Cero heridos, una rodilla raspada sin importancia y tres galletas no autorizadas. Situación estable."],
    ["Buzón de voz", "«Ha llamado a los abuelos. Ahora mismo no podemos atenderle porque estamos malcriando a sus hijos.»"],
    ["Aviso importante", "Si llamas, te van a contar que se han portado fenomenal… y te van a pedir que los traigas más a menudo. Cuelga mientras puedas."],
    ["Diagnóstico NSN", "Tus hijos están perfectamente. Lo que tú tienes se llama culpa de padre. Tratamiento: otra ronda."]
  ];
  var ultimo = -1;
  var modal = $("modal");
  $("panicBtn").addEventListener("click", function () {
    var i;
    do { i = Math.floor(Math.random() * mensajes.length); } while (i === ultimo && mensajes.length > 1);
    ultimo = i;
    $("modalTitle").textContent = "";
    $("modalText").textContent = "";
    modal.hidden = false;
    setTimeout(function () {
      $("modalTitle").textContent = mensajes[i][0];
      $("modalText").textContent = mensajes[i][1];
    }, 1100);
    $("modalClose").focus();
  });
  function cerrar() { modal.hidden = true; $("panicBtn").focus(); }
  $("modalClose").addEventListener("click", cerrar);
  modal.addEventListener("click", function (e) { if (e.target === modal) cerrar(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) cerrar(); });

  /* ---------- Mercados ---------- */
  var fmt2 = new Intl.NumberFormat("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var fmt0 = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 0 });
  function moverMercado() {
    document.querySelectorAll(".bolsa-row[data-base]").forEach(function (row) {
      var base = parseFloat(row.getAttribute("data-base"));
      var trend = parseInt(row.getAttribute("data-trend"), 10);
      var pct = trend === 0 ? 0 : trend * (2 + Math.random() * 12);
      if (trend < 0) pct = -(95 + Math.random() * 4.9);
      var precio = base * (1 + pct / 100);
      row.querySelector(".precio").textContent = (precio >= 100 ? String(Math.round(precio)).replace(/\B(?=(\d{3})+(?!\d))/g, ".") : fmt2.format(precio)) + " €";
      var v = row.querySelector(".var");
      v.textContent = (pct > 0 ? "+" : pct < 0 ? "−" : "") + fmt2.format(Math.abs(pct)).replace(/,(\d)\d$/, ",$1") + "%";
      v.className = "var " + (pct > 0 ? "up" : pct < 0 ? "down" : "");
    });
  }
  setInterval(moverMercado, 2500);

  var ac = 1;
  setInterval(function () { ac++; $("acCount").textContent = ac; }, 40000);

  /* ---------- El Bingo de Anuar ---------- */
  var FRASES = [
    "Pitu recuerda que tiene altas capacidades",
    "Pitu dice que hay que invertir",
    "Pitu pide agua con gas",
    "Carlota dice «Oye nena» u «Oye nene»",
    "Carlota busca un síntoma en Google",
    "Carlota comenta el precio de un bolso",
    "Pau promete (otra vez) las arepas",
    "Alguien recuerda el mate de Las Landas",
    "Anuar propone un juego de mesa",
    "Anuar negocia más tiempo con los abuelos",
    "Fran enseña una foto de su hijo",
    "Fran defiende una planta",
    "Fran abraza una columna",
    "Santi pide un Jägermeister",
    "Santi saca el móvil para farmear",
    "Naza mira el reloj",
    "Naza deja comida en el plato",
    "Nacho se sobresalta con un teléfono",
    "Alguien saca el tema de la llamada",
    "Euge dice que en los bares no llueve",
    "Alguien dice «una y nos vamos»",
    "Se habla del colegio",
    "Alguien dice «esto hay que repetirlo»",
    "Nadie sabe dividir la cuenta"
  ];
  var KEY = "nsn-bingo-v1";
  var carton, marcadas, cantado;
  function nuevoCarton() {
    var idx = FRASES.map(function (_, i) { return i; });
    for (var i = idx.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
    carton = idx.slice(0, 16);
    marcadas = new Array(16).fill(false);
    cantado = { lineas: 0, bingo: false };
  }
  function guardar() { try { localStorage.setItem(KEY, JSON.stringify({ c: carton, m: marcadas, k: cantado })); } catch (e) {} }
  try {
    var g = JSON.parse(localStorage.getItem(KEY) || "null");
    if (g && g.c && g.c.length === 16 && g.c.every(function (n) { return n < FRASES.length; })) { carton = g.c; marcadas = g.m; cantado = g.k || { lineas: 0, bingo: false }; }
  } catch (e) {}
  if (!carton) nuevoCarton();

  var LINEAS = [];
  for (var r = 0; r < 4; r++) { LINEAS.push([r*4, r*4+1, r*4+2, r*4+3]); LINEAS.push([r, r+4, r+8, r+12]); }
  LINEAS.push([0, 5, 10, 15]); LINEAS.push([3, 6, 9, 12]);

  var toastT;
  function toast(txt) {
    var t = $("bingoToast");
    t.textContent = txt; t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 3500);
  }

  function pintar() {
    var card = $("bingoCard");
    card.innerHTML = "";
    carton.forEach(function (n, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "bingo-cell" + (marcadas[i] ? " on" : "");
      b.setAttribute("aria-pressed", marcadas[i] ? "true" : "false");
      b.textContent = FRASES[n];
      b.addEventListener("click", function () {
        marcadas[i] = !marcadas[i];
        b.classList.toggle("on", marcadas[i]);
        b.setAttribute("aria-pressed", marcadas[i] ? "true" : "false");
        comprobar();
        guardar();
      });
      card.appendChild(b);
    });
    comprobar(true);
  }
  function comprobar(silencio) {
    var total = marcadas.filter(Boolean).length;
    var lineas = LINEAS.filter(function (l) { return l.every(function (i) { return marcadas[i]; }); }).length;
    $("bingoStatus").textContent = "Casillas marcadas: " + total + " de 16" + (lineas ? " · Líneas: " + lineas : "");
    if (silencio) { cantado.lineas = lineas; cantado.bingo = total === 16; return; }
    if (total === 16 && !cantado.bingo) toast("🎉 ¡¡BINGO!! Levántate y cántalo en voz alta. Premio: eliges el próximo juego de Anuar.");
    else if (lineas > cantado.lineas) toast("📣 ¡LÍNEA! Grítalo. Que se entere La Voladora entera.");
    cantado.lineas = lineas; cantado.bingo = total === 16;
  }
  $("bingoNew").addEventListener("click", function () { nuevoCarton(); guardar(); pintar(); });
  pintar();
})();
