// --- JavaScript voor de Cursor Glow Orb ---
document.addEventListener("mousemove", (e) => {
  const orb = document.getElementById("cursor-glow-orb");
  if (orb) {
    // Zorgt ervoor dat de orb de muis volgt
    orb.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  }
});

// --- JavaScript voor de Bewegende Achtergrond (Fluid Motion) ---
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("bg-blur-container");
  if (container) {
    // Voegt de CSS-klassen toe om de animatie te starten
    container.classList.add("fluid-background");
  }
});
