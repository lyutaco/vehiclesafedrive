"use strict";

const translations = {
  en: {
    demoMode: "DEMO MODE", language: "Language", communityNetwork: "COMMUNITY ROAD NETWORK",
    welcomeTitle: "Safer journeys, together.", welcomeCopy: "Share road conditions, keep trusted people close, and get clear next steps when something goes wrong.",
    localDemo: "Local demo · no live connection", communityUpdates: "COMMUNITY UPDATES", nearbyTraffic: "Nearby traffic",
    sampleFeed: "SAMPLE FEED", trafficIntro: "Demo reports from the community. Live nearby sharing is not connected.",
    shareUpdate: "Share a road update", reportType: "Update type", hazard: "Road hazard", congestion: "Heavy traffic",
    closure: "Road closure", location: "Road or location", locationPlaceholder: "e.g. North bridge", details: "Details",
    detailsPlaceholder: "What should other drivers know?", postUpdate: "Post update", areaOverview: "AREA OVERVIEW",
    roadView: "Road view", preview: "PREVIEW", mapDescription: "Illustrated road preview with sample report markers",
    hazardMarker: "Hazard", trafficMarker: "Traffic", youMarker: "You · demo",
    mapDisclaimer: "Illustration only. Location access and live maps are not enabled.", vehicleSafety: "VEHICLE SAFETY",
    smokeDetection: "Smoke detection", sensorStandby: "STANDBY", sensorAlert: "ALERT · TEST", sensorIntro: "A real smoke sensor is not connected. Use the test to preview the alert workflow.",
    smokeAlertTitle: "Possible smoke detected", smokeAdvice: "Pull over somewhere safe, switch off the engine if safe to do so, and move away from the vehicle. Contact local emergency services if there is fire or immediate danger.",
    smokeNoSend: "Demo alert only. No emergency service or manufacturer has been contacted.",
    resetSensor: "Acknowledge and reset demo sensor",
    testSmoke: "Simulate smoke detection", manufacturerQueue: "Manufacturer report queue",
    queueExplanation: "Smoke tests are saved locally as pending reports; no data is transmitted.",
    trustedContacts: "TRUSTED CONTACTS", emergencyHelp: "Emergency help",
    emergencyIntro: "Choose who should be included in an emergency message. This prototype prepares a message but cannot send it.",
    addContact: "Add a trusted contact", contactName: "Name", namePlaceholder: "Contact name", phoneNumber: "Phone number",
    phonePlaceholder: "+1 555 0100", saveContact: "Save contact", emergencyNote: "Emergency note (optional)",
    emergencyPlaceholder: "Describe what happened", prepareAlert: "Prepare emergency alert",
    emergencyCaveat: "For immediate danger, call your local emergency number directly. This demo cannot place calls or send messages.",
    savedOnDevice: "SAVED ON THIS DEVICE", incidentHistory: "Incident history",
    historyIntro: "Your demo reports and alert events are stored in this browser.", footerPrivacy: "Demo data stays in this browser on this device.",
    footerIntegrations: "Live maps, device sensors, messaging, and manufacturer services are not configured.",
    noTraffic: "No community updates yet. Share the first road report.", comments: "comments", comment: "Comment",
    writeComment: "Write a comment…", send: "Send", noComments: "No comments yet.",
    remove: "Remove", selectedContact: "Selected for emergency alerts", noContacts: "Add a trusted contact to prepare an emergency alert.",
    noIncidents: "No incidents saved yet.", hazardReport: "Road hazard", congestionReport: "Heavy traffic",
    closureReport: "Road closure", reportPosted: "Road update saved on this device.", commentSaved: "Comment saved on this device.",
    contactSaved: "Trusted contact saved on this device.", contactRemoved: "Contact removed.",
    smokeRecorded: "Smoke test recorded. A manufacturer report was added to the local queue; nothing was transmitted.",
    emergencyPrepared: "Emergency alert prepared for {names}. It has not been sent.",
    emergencyMessage: "Emergency assistance requested. {details}", noEmergencyContacts: "Select at least one trusted contact first.",
    localOnly: "Saved locally · not transmitted", smokeLogTitle: "Smoke detection test",
    smokeLogDetail: "Possible smoke event recorded. Manufacturer report queued locally only.",
    emergencyLogTitle: "Emergency alert prepared", emergencyLogDetail: "Prepared for {names}; no message was sent.",
    trafficLogTitle: "Community road report", trafficLogDetail: "{type} at {location}: {details}",
    storageUnavailable: "Browser storage is unavailable. Changes may not be saved after you close this page.",
    storageSaveFailed: "Could not save this update in browser storage. Check browser storage settings and try again.",
    distanceDemo: "Nearby · demo", justNow: "Just now", queueCount: "{count} pending",
    reportLabel: "Community report", kindHazard: "Hazard", kindCongestion: "Traffic", kindClosure: "Closure",
    minComment: "Write a comment before sending.", minDetails: "Add a short description of the road condition.",
    minLocation: "Enter a road or location."
  },
  es: {
    demoMode: "MODO DEMO", language: "Idioma", communityNetwork: "RED VIAL COMUNITARIA",
    welcomeTitle: "Viajes más seguros, juntos.", welcomeCopy: "Comparte el estado de las carreteras, mantén cerca a tus contactos de confianza y recibe pasos claros cuando algo salga mal.",
    localDemo: "Demo local · sin conexión en vivo", communityUpdates: "AVISOS DE LA COMUNIDAD", nearbyTraffic: "Tráfico cercano",
    sampleFeed: "EJEMPLOS", trafficIntro: "Avisos de demostración de la comunidad. El intercambio en vivo no está conectado.",
    shareUpdate: "Compartir aviso vial", reportType: "Tipo de aviso", hazard: "Peligro en la vía", congestion: "Tráfico intenso",
    closure: "Cierre de carretera", location: "Carretera o ubicación", locationPlaceholder: "p. ej., puente norte", details: "Detalles",
    detailsPlaceholder: "¿Qué deben saber otros conductores?", postUpdate: "Publicar aviso", areaOverview: "VISTA DE LA ZONA",
    roadView: "Mapa vial", preview: "VISTA PREVIA", mapDescription: "Vista ilustrada de carreteras con marcadores de ejemplo",
    hazardMarker: "Peligro", trafficMarker: "Tráfico", youMarker: "Tú · demo",
    mapDisclaimer: "Solo ilustración. La ubicación y los mapas en vivo no están habilitados.", vehicleSafety: "SEGURIDAD DEL VEHÍCULO",
    smokeDetection: "Detección de humo", sensorStandby: "EN ESPERA", sensorAlert: "ALERTA · PRUEBA",
    sensorIntro: "No hay un sensor de humo conectado. Usa la prueba para ver cómo funciona la alerta.",
    smokeAlertTitle: "Posible humo detectado", smokeAdvice: "Detente en un lugar seguro, apaga el motor si es seguro hacerlo y aléjate del vehículo. Contacta con los servicios de emergencia locales si hay fuego o peligro inmediato.",
    smokeNoSend: "Alerta de demostración. No se ha contactado con emergencias ni con el fabricante.",
    resetSensor: "Confirmar y reiniciar el sensor de demostración",
    testSmoke: "Simular detección de humo", manufacturerQueue: "Cola de informes al fabricante",
    queueExplanation: "Las pruebas de humo se guardan localmente como informes pendientes; no se transmite ningún dato.",
    trustedContacts: "CONTACTOS DE CONFIANZA", emergencyHelp: "Ayuda de emergencia",
    emergencyIntro: "Elige quién debe incluirse en un mensaje de emergencia. Este prototipo prepara el mensaje, pero no puede enviarlo.",
    addContact: "Añadir contacto de confianza", contactName: "Nombre", namePlaceholder: "Nombre del contacto",
    phoneNumber: "Número de teléfono", phonePlaceholder: "+34 600 000 000", saveContact: "Guardar contacto",
    emergencyNote: "Nota de emergencia (opcional)", emergencyPlaceholder: "Describe lo ocurrido",
    prepareAlert: "Preparar alerta de emergencia",
    emergencyCaveat: "Ante un peligro inmediato, llama directamente al número local de emergencias. Esta demo no puede llamar ni enviar mensajes.",
    savedOnDevice: "GUARDADO EN ESTE DISPOSITIVO", incidentHistory: "Historial de incidentes",
    historyIntro: "Los avisos y eventos de alerta de demostración se guardan en este navegador.",
    footerPrivacy: "Los datos de demostración permanecen en este navegador y dispositivo.",
    footerIntegrations: "Los mapas en vivo, sensores, mensajes y servicios del fabricante no están configurados.",
    noTraffic: "Todavía no hay avisos. Comparte el primer aviso vial.", comments: "comentarios", comment: "Comentar",
    writeComment: "Escribe un comentario…", send: "Enviar", noComments: "Todavía no hay comentarios.",
    remove: "Eliminar", selectedContact: "Seleccionar para alertas de emergencia",
    noContacts: "Añade un contacto de confianza para preparar una alerta.",
    noIncidents: "Todavía no hay incidentes guardados.", hazardReport: "Peligro en la vía",
    congestionReport: "Tráfico intenso", closureReport: "Cierre de carretera",
    reportPosted: "Aviso vial guardado en este dispositivo.", commentSaved: "Comentario guardado en este dispositivo.",
    contactSaved: "Contacto de confianza guardado en este dispositivo.", contactRemoved: "Contacto eliminado.",
    smokeRecorded: "Prueba de humo registrada. Se añadió un informe a la cola local; no se transmitió nada.",
    emergencyPrepared: "Alerta de emergencia preparada para {names}. No se ha enviado.",
    emergencyMessage: "Se solicita asistencia de emergencia. {details}",
    noEmergencyContacts: "Primero selecciona al menos un contacto de confianza.",
    localOnly: "Guardado localmente · no transmitido", smokeLogTitle: "Prueba de detección de humo",
    smokeLogDetail: "Posible evento de humo registrado. Informe al fabricante guardado solo en la cola local.",
    emergencyLogTitle: "Alerta de emergencia preparada",
    emergencyLogDetail: "Preparada para {names}; no se envió ningún mensaje.",
    trafficLogTitle: "Aviso vial comunitario", trafficLogDetail: "{type} en {location}: {details}",
    storageUnavailable: "El almacenamiento del navegador no está disponible. Es posible que los cambios no se guarden al cerrar esta página.",
    storageSaveFailed: "No se pudo guardar en el navegador. Revisa la configuración de almacenamiento e inténtalo de nuevo.",
    distanceDemo: "Cerca · demo", justNow: "Ahora", queueCount: "{count} pendientes",
    reportLabel: "Aviso comunitario", kindHazard: "Peligro", kindCongestion: "Tráfico", kindClosure: "Cierre",
    minComment: "Escribe un comentario antes de enviarlo.", minDetails: "Añade una breve descripción del estado de la carretera.",
    minLocation: "Introduce una carretera o ubicación."
  }
};

const storageKey = "safedrive-demo-v1";
const feedDefaults = [
  { id: "sample-1", kind: "hazard", titleKey: "sampleHazardTitle", detailKey: "sampleHazardDetail", sample: true, comments: [] },
  { id: "sample-2", kind: "congestion", titleKey: "sampleTrafficTitle", detailKey: "sampleTrafficDetail", sample: true, comments: [] }
];
translations.en.sampleHazardTitle = "Debris on the road";
translations.en.sampleHazardDetail = "Loose branches reported near the right lane.";
translations.en.sampleTrafficTitle = "Slow traffic ahead";
translations.en.sampleTrafficDetail = "Traffic is moving slowly near the junction.";
translations.es.sampleHazardTitle = "Obstáculos en la carretera";
translations.es.sampleHazardDetail = "Se han reportado ramas sueltas cerca del carril derecho.";
translations.es.sampleTrafficTitle = "Tráfico lento más adelante";
translations.es.sampleTrafficDetail = "El tráfico avanza lentamente cerca del cruce.";

function freshState() {
  return {
    language: "en",
    feed: feedDefaults.map((item) => ({ ...item })),
    contacts: [],
    incidents: [],
    manufacturerQueue: [],
    smokeActive: false
  };
}

const liveNotice = document.getElementById("live-notice");
const storageWarning = document.getElementById("storage-warning");
let storageAvailable = true;
let state = loadState();
let openCommentsFor = null;
let noticeTimer = null;

function loadState() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return freshState();
    const parsed = JSON.parse(saved);
    return {
      ...freshState(),
      ...parsed,
      language: translations[parsed.language] ? parsed.language : "en",
      feed: Array.isArray(parsed.feed) ? parsed.feed : freshState().feed,
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
      incidents: Array.isArray(parsed.incidents) ? parsed.incidents : [],
      manufacturerQueue: Array.isArray(parsed.manufacturerQueue) ? parsed.manufacturerQueue : [],
      smokeActive: Boolean(parsed.smokeActive)
    };
  } catch (error) {
    storageAvailable = false;
    console.error("Could not read SafeDrive demo data from browser storage.", error);
    return freshState();
  }
}

function persist() {
  if (!storageAvailable) return false;
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    return true;
  } catch (error) {
    storageAvailable = false;
    console.error("Could not save SafeDrive demo data to browser storage.", error);
    storageWarning.textContent = t("storageSaveFailed");
    storageWarning.hidden = false;
    return false;
  }
}

function t(key, vars) {
  const strings = translations[state.language] || translations.en;
  let value = strings[key] || translations.en[key] || key;
  if (vars) {
    Object.keys(vars).forEach((name) => {
      value = value.replaceAll(`{${name}}`, String(vars[name]));
    });
  }
  return value;
}

function el(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function showNotice(message, tone) {
  window.clearTimeout(noticeTimer);
  liveNotice.textContent = message;
  liveNotice.className = tone === "error" ? "notice notice-error" : "notice";
  liveNotice.hidden = false;
  noticeTimer = window.setTimeout(() => { liveNotice.hidden = true; }, 6500);
}

function applyLanguage() {
  document.documentElement.lang = state.language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.getElementById("language").value = state.language;
  document.getElementById("language").setAttribute("aria-label", t("language"));
  if (!storageAvailable) {
    storageWarning.textContent = t("storageUnavailable");
    storageWarning.hidden = false;
  }
  renderAll();
}

function kindLabel(kind) {
  return t(kind === "congestion" ? "kindCongestion" : kind === "closure" ? "kindClosure" : "kindHazard");
}

function relativeAge(item) {
  if (item.sample) return t("distanceDemo");
  return t("justNow");
}

function renderFeed() {
  const container = document.getElementById("traffic-feed");
  container.replaceChildren();
  if (state.feed.length === 0) {
    container.append(el("p", "empty-state", t("noTraffic")));
    return;
  }
  state.feed.forEach((item) => {
    const card = el("article", "traffic-card");
    const top = el("div", "traffic-card-top");
    const type = el("div", "traffic-kind");
    const icon = el("span", `kind-icon ${item.kind || "hazard"}`, item.kind === "congestion" ? "≋" : item.kind === "closure" ? "×" : "!");
    icon.setAttribute("aria-hidden", "true");
    type.append(icon, el("span", "", item.sample ? t("reportLabel") : kindLabel(item.kind)));
    top.append(type, el("span", "report-age", relativeAge(item)));
    const title = el("p", "report-title", item.sample ? t(item.titleKey) : item.typeKey ? t(item.typeKey) : item.title);
    const details = el("p", "", item.sample ? t(item.detailKey) : item.details);
    const actions = el("div", "traffic-card-actions");
    const commentCount = Array.isArray(item.comments) ? item.comments.length : 0;
    const commentButton = el("button", "text-button", `${commentCount} ${t("comments")} · ${t("comment")}`);
    commentButton.type = "button";
    commentButton.addEventListener("click", () => {
      openCommentsFor = openCommentsFor === item.id ? null : item.id;
      renderFeed();
    });
    actions.append(el("span", "distance-label", t("distanceDemo")), commentButton);
    card.append(top, title, details, actions);

    if (openCommentsFor === item.id) {
      const comments = el("div", "comment-list");
      if (!commentCount) comments.append(el("p", "comment", t("noComments")));
      (item.comments || []).forEach((comment) => {
        const line = el("p", "comment");
        line.append(el("strong", "", `${comment.name || t("reportLabel")}: `), document.createTextNode(comment.text));
        comments.append(line);
      });
      const form = el("form", "comment-form");
      const input = el("input");
      input.type = "text";
      input.maxLength = 180;
      input.required = true;
      input.placeholder = t("writeComment");
      input.setAttribute("aria-label", t("writeComment"));
      const send = el("button", "button button-primary", t("send"));
      send.type = "submit";
      form.append(input, send);
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const text = input.value.trim();
        if (!text) {
          showNotice(t("minComment"), "error");
          return;
        }
        item.comments = Array.isArray(item.comments) ? item.comments : [];
        item.comments.push({ name: t("reportLabel"), text });
        if (persist()) showNotice(t("commentSaved"));
        renderFeed();
      });
      comments.append(form);
      card.append(comments);
    }
    container.append(card);
  });
}

function renderContacts() {
  const container = document.getElementById("contacts-list");
  container.replaceChildren();
  if (!state.contacts.length) {
    container.append(el("p", "empty-state", t("noContacts")));
    return;
  }
  state.contacts.forEach((contact) => {
    const row = el("div", "contact-row");
    const checkbox = el("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(contact.selected);
    checkbox.setAttribute("aria-label", `${t("selectedContact")}: ${contact.name}`);
    checkbox.addEventListener("change", () => {
      contact.selected = checkbox.checked;
      persist();
    });
    const info = el("div", "contact-info");
    info.append(el("strong", "", contact.name), el("span", "", contact.phone));
    const remove = el("button", "remove-contact", t("remove"));
    remove.type = "button";
    remove.setAttribute("aria-label", `${t("remove")} ${contact.name}`);
    remove.addEventListener("click", () => {
      state.contacts = state.contacts.filter((entry) => entry.id !== contact.id);
      persist();
      renderContacts();
    });
    row.append(checkbox, info, remove);
    container.append(row);
  });
}

function formatTime(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const locale = state.language === "es" ? "es-ES" : "en";
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(date);
}

function incidentText(incident) {
  if (incident.kind === "smoke") return [t("smokeLogTitle"), t("smokeLogDetail")];
  if (incident.kind === "emergency") {
    const names = (incident.names || []).join(", ");
    return [t("emergencyLogTitle"), t("emergencyLogDetail", { names })];
  }
  if (incident.kind === "traffic") {
    return [t("trafficLogTitle"), t("trafficLogDetail", {
      type: t(incident.typeKey),
      location: incident.location,
      details: incident.details
    })];
  }
  return [t("reportLabel"), incident.details || ""];
}

function renderIncidents() {
  const list = document.getElementById("incident-log");
  list.replaceChildren();
  document.getElementById("history-count").textContent = String(state.incidents.length);
  if (!state.incidents.length) {
    list.append(el("li", "empty-state", t("noIncidents")));
    return;
  }
  state.incidents.slice().reverse().forEach((incident) => {
    const row = el("li");
    const icon = el("span", "log-icon", incident.kind === "smoke" ? "!" : incident.kind === "emergency" ? "♡" : "↗");
    icon.setAttribute("aria-hidden", "true");
    const copy = el("div", "log-copy");
    const [title, detail] = incidentText(incident);
    copy.append(el("strong", "", title), el("p", "", detail));
    if (incident.kind === "smoke") copy.append(el("p", "", t("localOnly")));
    row.append(icon, copy, el("time", "log-date", formatTime(incident.createdAt)));
    list.append(row);
  });
}

function renderQueue() {
  const list = document.getElementById("manufacturer-queue");
  list.replaceChildren();
  document.getElementById("queue-count").textContent = String(state.manufacturerQueue.length);
  state.manufacturerQueue.slice().reverse().forEach((report) => {
    const row = el("div", "queue-item");
    row.append(el("strong", "", t("smokeLogTitle")), el("span", "", t("localOnly")));
    list.append(row);
  });
}

function renderSensor() {
  document.getElementById("smoke-alert").hidden = !state.smokeActive;
  const status = document.getElementById("sensor-status");
  status.replaceChildren();
  const dot = el("span", "status-dot");
  dot.setAttribute("aria-hidden", "true");
  status.append(dot, el("span", "", t(state.smokeActive ? "sensorAlert" : "sensorStandby")));
  if (state.smokeActive) status.classList.add("sensor-warning");
  else status.classList.remove("sensor-warning");
}

function renderAll() {
  renderFeed();
  renderContacts();
  renderIncidents();
  renderQueue();
  renderSensor();
}

document.getElementById("language").addEventListener("change", (event) => {
  state.language = translations[event.target.value] ? event.target.value : "en";
  persist();
  applyLanguage();
});

document.getElementById("report-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const kind = document.getElementById("report-type").value;
  const location = document.getElementById("report-location").value.trim();
  const details = document.getElementById("report-details").value.trim();
  if (!location) {
    showNotice(t("minLocation"), "error");
    return;
  }
  if (!details) {
    showNotice(t("minDetails"), "error");
    return;
  }
  const typeKey = kind === "congestion" ? "congestionReport" : kind === "closure" ? "closureReport" : "hazardReport";
  state.feed.push({
    id: `report-${Date.now()}`,
    kind,
    typeKey,
    details: `${location} · ${details}`,
    sample: false,
    comments: []
  });
  state.incidents.push({ id: `incident-${Date.now()}`, kind: "traffic", typeKey, location, details, createdAt: new Date().toISOString() });
  const saved = persist();
  event.target.reset();
  if (saved) showNotice(t("reportPosted"));
  renderFeed();
  renderIncidents();
});

document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("contact-name").value.trim();
  const phone = document.getElementById("contact-phone").value.trim();
  if (!name || !phone) return;
  state.contacts.push({ id: `contact-${Date.now()}`, name, phone, selected: true });
  const saved = persist();
  event.target.reset();
  if (saved) showNotice(t("contactSaved"));
  renderContacts();
});

document.getElementById("smoke-test").addEventListener("click", () => {
  const createdAt = new Date().toISOString();
  const id = `smoke-${Date.now()}`;
  state.smokeActive = true;
  state.incidents.push({ id, kind: "smoke", createdAt });
  state.manufacturerQueue.push({ id, createdAt, status: "pending-local" });
  const saved = persist();
  renderSensor();
  renderIncidents();
  renderQueue();
  if (saved) showNotice(t("smokeRecorded"), "error");
});

document.getElementById("reset-smoke").addEventListener("click", () => {
  state.smokeActive = false;
  persist();
  renderSensor();
});

document.getElementById("prepare-emergency").addEventListener("click", () => {
  const selected = state.contacts.filter((contact) => contact.selected);
  if (!selected.length) {
    showNotice(t("noEmergencyContacts"), "error");
    return;
  }
  const names = selected.map((contact) => contact.name);
  const details = document.getElementById("emergency-details").value.trim();
  state.incidents.push({
    id: `emergency-${Date.now()}`,
    kind: "emergency",
    names,
    message: t("emergencyMessage", { details }),
    createdAt: new Date().toISOString()
  });
  persist();
  renderIncidents();
  showNotice(t("emergencyPrepared", { names: names.join(", ") }), "error");
});

applyLanguage();
if (!storageAvailable) {
  storageWarning.textContent = t("storageUnavailable");
  storageWarning.hidden = false;
}
