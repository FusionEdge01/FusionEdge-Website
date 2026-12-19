document.getElementById("year").textContent = new Date().getFullYear();

const menu = document.querySelector(".menu-toggle");
menu.hidden = false;
menu.addEventListener("click", () => {
    menu.setAttribute("aria-expanded", menu.getAttribute("aria-expanded") !== "true");
});
document.querySelector(".nav").addEventListener("click", event => {
    if (event.target.closest("a")) menu.setAttribute("aria-expanded", "false");
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        menu.setAttribute("aria-expanded", "false");
        menu.focus();
    }
});

const filters = document.querySelector(".filters");
const games = document.querySelectorAll(".game");
const count = document.getElementById("game-count");
// Apple and Google Play list Fidget Master under different subtitles.
const fidgetTitle = document.querySelector("[data-ios-title]");
const playTitle = fidgetTitle.textContent;
filters.hidden = false;
filters.addEventListener("click", event => {
    const selected = event.target.closest("button");
    if (!selected) return;

    for (const button of filters.querySelectorAll("button")) {
        button.setAttribute("aria-pressed", button === selected);
    }

    const platform = selected.dataset.platform;
    fidgetTitle.textContent = platform === "ios" ? fidgetTitle.dataset.iosTitle : playTitle;
    let visible = 0;
    for (const game of games) {
        game.hidden = platform !== "all" && !game.dataset.platforms.split(" ").includes(platform);
        if (!game.hidden) visible++;
    }
    for (const link of document.querySelectorAll("[data-store]")) {
        link.hidden = platform !== "all" && link.dataset.store !== platform;
    }
    count.textContent = `${visible} games shown`;
});

document.querySelector('.hero a[href="#games"]').addEventListener("click", () => {
    filters.querySelector('[data-platform="all"]').click();
});

// Only contact YouTube on play. Local files have no HTTP referrer, so open the watch page directly.
const player = document.getElementById("player");
const frame = player.querySelector("iframe");
if (location.protocol !== "file:" && typeof player.showModal === "function") {
    for (const link of document.querySelectorAll(".preview")) {
        link.addEventListener("click", event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            const id = new URL(link.href).searchParams.get("v");
            if (!id) return;
            event.preventDefault();
            player.showModal();
            frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&playsinline=1&rel=0`;
        });
    }
    player.addEventListener("click", event => {
        if (event.target === player) player.close();
    });
    player.addEventListener("close", () => frame.removeAttribute("src"));
}
