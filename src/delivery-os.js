const deliveryPayload = {
  scope: "Greek national local-commerce delivery network",
  coverageRule: "show live, partner-served, requested, or not-ready zones honestly",
  connectors: ["efood", "Wolt", "Delivery Hero", "DoorDash", "generic courier/POS"],
  firstPilotZones: ["Rhodes", "Athens", "Thessaloniki", "Greek islands", "mainland towns"],
  codexNext: [
    "create Supabase schema for zones, shops, menus, drivers, orders, dispatch matches, partner connectors and invoices",
    "connect ASTRANOV identity and profiles",
    "port vendor menu and order confirmation logic from astranov.eu",
    "add a map-backed Greece zone surface",
    "build dispatch ranking and partner handoff rails",
    "keep payments in test mode until tax, invoice and rider payout rules are verified"
  ]
};

window.ASTRANOV_DELIVERY_OS = deliveryPayload;
window.addEventListener("DOMContentLoaded", () => installDeliveryOrb(0));

function installDeliveryOrb(attempt) {
  if (typeof window.materializeOrb !== "function") {
    if (attempt < 80) setTimeout(() => installDeliveryOrb(attempt + 1), 100);
    return;
  }

  window.materializeOrb({
    id: "delivery",
    label: "Delivery OS",
    glyph: "DL",
    color: "#5eb8ff",
    ring: "outer",
    angle: 18,
    use: "hi",
    panel: "chat"
  });

  const savedJob = {
    updatedAt: new Date().toISOString(),
    fromLab: "chatgpt-delivery-os",
    summary: "Build ASTRANOV Delivery OS for Greece with honest coverage and partner connectors.",
    lastPrompt: "Continue implementation using CODEX_DELIVERY_OS_HANDOFF.md and window.ASTRANOV_DELIVERY_OS.",
    messages: [{ role: "assistant", content: JSON.stringify(deliveryPayload, null, 2) }],
    provider: "codex"
  };

  localStorage.setItem(window.ASTRANOV_CONFIG?.continuationKey || "astranov:job-continuation", JSON.stringify(savedJob));
  console.log("ASTRANOV Delivery OS handoff loaded", deliveryPayload);
}
