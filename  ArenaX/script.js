const nav = document.getElementById("bottom-nav");
const screens = [...document.querySelectorAll(".screen")];
const navItems = [...document.querySelectorAll(".bottom-nav .nav-item[data-screen]")];
const screenTriggers = [...document.querySelectorAll("[data-screen]")];

const homeGameTiles = [...document.querySelectorAll("#home-games .game-tile")];
const platformButtons = [...document.querySelectorAll("#platform-row .platform")];
const tournamentChips = [...document.querySelectorAll("#scr-tournaments .chip")];

function showScreen(screenId) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === screenId);
  });

  const showNav = screenId !== "scr-login";
  nav.classList.toggle("visible", showNav);

  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.screen === screenId);
  });
}

screenTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const targetScreen = trigger.dataset.screen;
    if (targetScreen) {
      showScreen(targetScreen);
    }
  });
});

homeGameTiles.forEach((tile) => {
  tile.addEventListener("click", () => {
    homeGameTiles.forEach((node) => node.classList.remove("active"));
    tile.classList.add("active");
  });
});

platformButtons.forEach((button) => {
  button.addEventListener("click", () => {
    platformButtons.forEach((node) => node.classList.remove("active"));
    button.classList.add("active");
  });
});

tournamentChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    tournamentChips.forEach((node) => node.classList.remove("active"));
    chip.classList.add("active");
  });
});
