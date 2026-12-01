"use strict";

// Keep shared grading and input-reset behavior; append the existing explanation.
document.querySelectorAll(".quiz").forEach((quiz) => {
    quiz.querySelector(".check").addEventListener("click", () => {
        if (!quiz.querySelector("input:checked")) return;
        const feedback = quiz.querySelector(".feedback");
        const explanation = quiz.querySelector("details p").textContent.trim();
        feedback.append(document.createTextNode(" " + explanation));
    });
});
