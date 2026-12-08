"use strict";

const setSelect = document.querySelector("#card-set");
const card = document.querySelector("#flashcard");
const status = document.querySelector("#status");
const study = document.querySelector("#study");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const sets = flashcardSets;
let position = 0;

function renderCard() {
    const set = sets[Number(setSelect.value)];
    const item = set.cards[position];
    document.querySelector("#set-title").textContent = set.name;
    document.querySelector("#progress").textContent = `Карта ${position + 1} от ${set.cards.length} · № ${item.number}`;
    document.querySelector("#question").textContent = item.question;
    document.querySelector("#answer").textContent = item.answer;
    document.querySelector("#answer-panel").hidden = true;
    document.querySelector("#card-hint").textContent = "Натисни картата, за да покажеш отговора.";
    card.setAttribute("aria-expanded", "false");
    previous.disabled = position === 0;
    next.disabled = position === set.cards.length - 1;
}

function loadCards() {
    setSelect.replaceChildren(...sets.map((set, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = `${set.module}. ${set.name} (${set.cards.length})`;
        return option;
    }));
    position = 0;
    renderCard();
    study.hidden = false;
    status.textContent = `${sets.reduce((total, set) => total + set.cards.length, 0)} карти в ${sets.length} комплекта.`;
}

card.addEventListener("click", () => {
    const expanded = card.getAttribute("aria-expanded") !== "true";
    card.setAttribute("aria-expanded", String(expanded));
    document.querySelector("#answer-panel").hidden = !expanded;
    document.querySelector("#card-hint").textContent = expanded
        ? "Натисни картата, за да скриеш отговора."
        : "Натисни картата, за да покажеш отговора.";
});
setSelect.addEventListener("change", () => {
    position = 0;
    renderCard();
});
previous.addEventListener("click", () => {
    if (position > 0) {
        position--;
        renderCard();
    }
});
next.addEventListener("click", () => {
    if (position < sets[Number(setSelect.value)].cards.length - 1) {
        position++;
        renderCard();
    }
});
loadCards();
