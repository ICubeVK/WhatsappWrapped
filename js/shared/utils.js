// Small function to get nodes in the DOM
export const DOM = to_get => document.querySelector(to_get);

export function cleanupDOM() {
    DOM("#error_card").textContent = "";
    DOM("#output").textContent = "";
}