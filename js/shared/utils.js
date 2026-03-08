// Small function to get nodes in the DOM
export const DOM = to_get => document.querySelector(to_get);

export function cleanupDOM() {
    DOM("#error_card").textContent = "";
    DOM("#output").textContent = "";
}

export function randomPalette(n) {
    const coolors = [
        "#335c67", "#fff3b0", "#e09f3e", "#9e2a2b", "#540b0e",
        "#264653", "#2a9d8f", "#e9c46a", "#f4a261", "#e76f51",
        "#780000", "#c1121f", "#fdf0d5", "#003049", "#669bbc",
        "#335c67", "#fff3b0", "#e09f3e", "#9e2a2b", "#540b0e",
        "#d88c9a", "#f2d0a9", "#f1e3d3", "#99c1b9", "#8e7dbe",
        "#0466c8", "#0353a4", "#023e7d", "#002855", "#001845",
        "#001233", "#33415c", "#5c677d", "#7d8597", "#979dac",
        "#03071e", "#370617", "#6a040f", "#9d0208", "#d00000",
        "#dc2f02", "#e85d04", "#f48c06", "#faa307", "#ffba08",
        "#f72585", "#b5179e", "#7209b7", "#560bad", "#480ca8",
        "#3a0ca3", "#3f37c9", "#4361ee", "#4895ef", "#4cc9f0"
    ];

    // n in bounds
    const limit = Math.min(Math.max(n, 1), coolors.length);
    const shuffled = coolors.map((color, index) => [index, color]).sort(() => Math.random() - 0.5).map(item => item[1]);
    return shuffled.slice(0, limit);
}
