"use strict";

// Fixed snapshots for these two listings; no instruction interpreter.
const executionTraces = {
    "hello": {
        "instructions": [
            {
                "address": 0,
                "text": "GOTO 2"
            },
            {
                "address": 2,
                "text": "ICONST 6"
            },
            {
                "address": 4,
                "text": "NEWARRAY 1"
            },
            {
                "address": 6,
                "text": "ICONST 72"
            },
            {
                "address": 8,
                "text": "ICONST 101"
            },
            {
                "address": 10,
                "text": "ICONST 108"
            },
            {
                "address": 12,
                "text": "ICONST 108"
            },
            {
                "address": 14,
                "text": "ICONST 111"
            },
            {
                "address": 16,
                "text": "ICONST 33"
            },
            {
                "address": 18,
                "text": "ICONST 6"
            },
            {
                "address": 20,
                "text": "CASTOREALL"
            },
            {
                "address": 21,
                "text": "ICONST 3"
            },
            {
                "address": 23,
                "text": "ICONST 1"
            },
            {
                "address": 25,
                "text": "PRINT"
            },
            {
                "address": 26,
                "text": "HALT"
            }
        ],
        "states": [
            {
                "pc": 0,
                "stack": [],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": null,
                "output": "",
                "halted": false,
                "note": "Начално състояние преди първата инструкция."
            },
            {
                "pc": 2,
                "stack": [],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": null,
                "output": "",
                "halted": false,
                "note": "GOTO 2 прехвърля управлението към адрес 2."
            },
            {
                "pc": 4,
                "stack": [
                    6
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": null,
                "output": "",
                "halted": false,
                "note": "ICONST 6 поставя дължината на бъдещия масив в стека."
            },
            {
                "pc": 6,
                "stack": [
                    "0 (референция към масив #0)"
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": [
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
                ],
                "output": "",
                "halted": false,
                "note": "NEWARRAY 1 заменя дължината с референция 0 към нов char[6]. Елементите са нули."
            },
            {
                "pc": 8,
                "stack": [
                    "0 (референция към масив #0)",
                    72
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": [
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
                ],
                "output": "",
                "halted": false,
                "note": "ICONST 72 поставя кода на H."
            },
            {
                "pc": 10,
                "stack": [
                    "0 (референция към масив #0)",
                    72,
                    101
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": [
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
                ],
                "output": "",
                "halted": false,
                "note": "ICONST 101 поставя кода на e."
            },
            {
                "pc": 12,
                "stack": [
                    "0 (референция към масив #0)",
                    72,
                    101,
                    108
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": [
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
                ],
                "output": "",
                "halted": false,
                "note": "ICONST 108 поставя кода на l."
            },
            {
                "pc": 14,
                "stack": [
                    "0 (референция към масив #0)",
                    72,
                    101,
                    108,
                    108
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": [
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
                ],
                "output": "",
                "halted": false,
                "note": "ICONST 108 поставя кода на второто l."
            },
            {
                "pc": 16,
                "stack": [
                    "0 (референция към масив #0)",
                    72,
                    101,
                    108,
                    108,
                    111
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": [
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
                ],
                "output": "",
                "halted": false,
                "note": "ICONST 111 поставя кода на o."
            },
            {
                "pc": 18,
                "stack": [
                    "0 (референция към масив #0)",
                    72,
                    101,
                    108,
                    108,
                    111,
                    33
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": [
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
                ],
                "output": "",
                "halted": false,
                "note": "ICONST 33 поставя кода на !."
            },
            {
                "pc": 20,
                "stack": [
                    "0 (референция към масив #0)",
                    72,
                    101,
                    108,
                    108,
                    111,
                    33,
                    6
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": [
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
                ],
                "output": "",
                "halted": false,
                "note": "ICONST 6 поставя броя символи за CASTOREALL."
            },
            {
                "pc": 21,
                "stack": [
                    "0 (референция към масив #0)"
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": [
                    72,
                    101,
                    108,
                    108,
                    111,
                    33
                ],
                "output": "",
                "halted": false,
                "note": "CASTOREALL записва шестте кода в масив #0 и премахва кодовете и броя им. Референцията остава в стека."
            },
            {
                "pc": 23,
                "stack": [
                    "0 (референция към масив #0)",
                    3
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": [
                    72,
                    101,
                    108,
                    108,
                    111,
                    33
                ],
                "output": "",
                "halted": false,
                "note": "ICONST 3 поставя кода на типа за PRINT: символен масив."
            },
            {
                "pc": 25,
                "stack": [
                    "0 (референция към масив #0)",
                    3,
                    1
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": [
                    72,
                    101,
                    108,
                    108,
                    111,
                    33
                ],
                "output": "",
                "halted": false,
                "note": "ICONST 1 поставя броя аргументи за PRINT."
            },
            {
                "pc": 26,
                "stack": [],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": [
                    72,
                    101,
                    108,
                    108,
                    111,
                    33
                ],
                "output": "Hello!",
                "halted": false,
                "note": "PRINT извежда Hello! и премахва стойността, типа и броя аргументи."
            },
            {
                "pc": 27,
                "stack": [],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": [
                    72,
                    101,
                    108,
                    108,
                    111,
                    33
                ],
                "output": "Hello!",
                "halted": true,
                "note": "HALT спира изпълнението. Няма следваща инструкция; стекът не се променя."
            }
        ]
    },
    "sum": {
        "instructions": [
            {
                "address": 0,
                "text": "GOTO 8"
            },
            {
                "address": 2,
                "text": "ILOAD 0"
            },
            {
                "address": 4,
                "text": "ILOAD 1"
            },
            {
                "address": 6,
                "text": "IADD"
            },
            {
                "address": 7,
                "text": "IRETURN"
            },
            {
                "address": 8,
                "text": "GOTO 10"
            },
            {
                "address": 10,
                "text": "ICONST 10"
            },
            {
                "address": 12,
                "text": "ICONST 5"
            },
            {
                "address": 14,
                "text": "ICONST 2"
            },
            {
                "address": 16,
                "text": "CALL 2"
            },
            {
                "address": 18,
                "text": "ICONST 0"
            },
            {
                "address": 20,
                "text": "ICONST 1"
            },
            {
                "address": 22,
                "text": "PRINT"
            },
            {
                "address": 23,
                "text": "HALT"
            }
        ],
        "states": [
            {
                "pc": 0,
                "stack": [],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": null,
                "output": "",
                "halted": false,
                "note": "Начално състояние преди първата инструкция."
            },
            {
                "pc": 8,
                "stack": [],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": null,
                "output": "",
                "halted": false,
                "note": "GOTO 8 пропуска тялото на sum."
            },
            {
                "pc": 10,
                "stack": [],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": null,
                "output": "",
                "halted": false,
                "note": "GOTO 10 прехвърля управлението към тялото на main."
            },
            {
                "pc": 12,
                "stack": [
                    10
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": null,
                "output": "",
                "halted": false,
                "note": "ICONST 10 поставя първия аргумент."
            },
            {
                "pc": 14,
                "stack": [
                    10,
                    5
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": null,
                "output": "",
                "halted": false,
                "note": "ICONST 5 поставя втория аргумент."
            },
            {
                "pc": 16,
                "stack": [
                    10,
                    5,
                    2
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": null,
                "output": "",
                "halted": false,
                "note": "ICONST 2 поставя броя аргументи, а не адреса на функцията."
            },
            {
                "pc": 2,
                "stack": [],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    },
                    {
                        "id": "sum",
                        "name": "sum",
                        "locals": [
                            "a = 10",
                            "b = 5"
                        ],
                        "returnTo": 18
                    }
                ],
                "heap": null,
                "output": "",
                "halted": false,
                "note": "CALL 2 премахва двата аргумента и броя им, създава кадър за sum с a = 10 и b = 5 и адрес за връщане 18. Следва адрес 2."
            },
            {
                "pc": 4,
                "stack": [
                    10
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    },
                    {
                        "id": "sum",
                        "name": "sum",
                        "locals": [
                            "a = 10",
                            "b = 5"
                        ],
                        "returnTo": 18
                    }
                ],
                "heap": null,
                "output": "",
                "halted": false,
                "note": "ILOAD 0 зарежда стойността на a от локална позиция 0."
            },
            {
                "pc": 6,
                "stack": [
                    10,
                    5
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    },
                    {
                        "id": "sum",
                        "name": "sum",
                        "locals": [
                            "a = 10",
                            "b = 5"
                        ],
                        "returnTo": 18
                    }
                ],
                "heap": null,
                "output": "",
                "halted": false,
                "note": "ILOAD 1 зарежда стойността на b от локална позиция 1."
            },
            {
                "pc": 7,
                "stack": [
                    15
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    },
                    {
                        "id": "sum",
                        "name": "sum",
                        "locals": [
                            "a = 10",
                            "b = 5"
                        ],
                        "returnTo": 18
                    }
                ],
                "heap": null,
                "output": "",
                "halted": false,
                "note": "IADD премахва 10 и 5 и поставя сумата 15."
            },
            {
                "pc": 18,
                "stack": [
                    15
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": null,
                "output": "",
                "halted": false,
                "note": "IRETURN връща 15 към извикващия контекст и премахва кадъра на sum. Следва адрес 18."
            },
            {
                "pc": 20,
                "stack": [
                    15,
                    0
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": null,
                "output": "",
                "halted": false,
                "note": "ICONST 0 поставя кода на типа int за PRINT."
            },
            {
                "pc": 22,
                "stack": [
                    15,
                    0,
                    1
                ],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": null,
                "output": "",
                "halted": false,
                "note": "ICONST 1 поставя броя аргументи за PRINT."
            },
            {
                "pc": 23,
                "stack": [],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": null,
                "output": "15",
                "halted": false,
                "note": "PRINT извежда 15 и премахва стойността, типа и броя аргументи."
            },
            {
                "pc": 24,
                "stack": [],
                "frames": [
                    {
                        "id": "main",
                        "name": "Начален кадър · main",
                        "locals": [],
                        "returnTo": null
                    }
                ],
                "heap": null,
                "output": "15",
                "halted": true,
                "note": "HALT спира изпълнението. Няма следваща инструкция; стекът не се променя."
            }
        ]
    }
};

function traceElement(tag, text, className = "") {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    return element;
}

document.querySelectorAll("[data-trace]").forEach((demo) => {
    const trace = executionTraces[demo.dataset.trace];
    const list = demo.querySelector(".trace-list");
    const slider = demo.querySelector("input[type=range]");
    const play = demo.querySelector('[data-action="play"]');
    let position = 0;
    let timer = null;
    const rows = new Map();
    trace.instructions.forEach((instruction) => {
        const row = document.createElement("li");
        row.dataset.address = instruction.address;
        row.append(traceElement("code", `${instruction.address}: ${instruction.text}`));
        row.append(traceElement("span", "", "trace-mark"));
        list.append(row);
        rows.set(instruction.address, row);
    });

    function pause() {
        clearInterval(timer);
        timer = null;
        play.textContent = "▶ Пусни";
        play.setAttribute("aria-pressed", "false");
    }

    function render() {
        const state = trace.states[position];
        const previous = position ? trace.states[position - 1] : null;
        // The preceding snapshot's PC is the instruction just executed.
        const executed = previous ? previous.pc : null;
        demo.dataset.step = position;
        rows.forEach((row, address) => {
            const upcoming = !state.halted && address === state.pc;
            const done = address === executed;
            row.classList.toggle("is-next", upcoming);
            row.classList.toggle("is-executed", done);
            row.querySelector(".trace-mark").textContent = upcoming
                ? "Следваща"
                : done ? "Изпълнена" : "";
            if (upcoming) row.setAttribute("aria-current", "step");
            else row.removeAttribute("aria-current");
        });
        const visibleRow = rows.get(state.halted ? executed : state.pc);
        if (visibleRow) {
            const top = visibleRow.offsetTop;
            const bottom = top + visibleRow.offsetHeight;
            if (top < list.scrollTop || bottom > list.scrollTop + list.clientHeight) {
                list.scrollTop = Math.max(0, top - list.clientHeight / 2);
            }
        }
        demo.querySelectorAll(".trace-pc").forEach((counter) => {
            counter.textContent = `PC = ${state.pc}${state.halted ? " · край на кода" : " · следващ адрес"}`;
        });
        demo.querySelector(".trace-transition").textContent = previous
            ? `Изпълнена: ${executed}. PC: ${previous.pc} → ${state.pc}${state.halted ? " (HALT)" : ""}.`
            : "Още няма изпълнена инструкция.";

        const oldStack = previous ? previous.stack : [];
        let prefix = 0;
        while (prefix < oldStack.length && prefix < state.stack.length && oldStack[prefix] === state.stack[prefix]) prefix++;
        const removed = oldStack.slice(prefix);
        const stack = demo.querySelector(".trace-stack");
        stack.replaceChildren();
        // Snapshots store base-to-top; the visual stack shows top-to-base.
        state.stack.map((value, index) => ({ value, index })).reverse().forEach(({ value, index }) => {
            const changed = index >= prefix;
            const label = changed ? (removed.length ? "Променена" : "Добавена") : "";
            const item = traceElement("li", String(value), changed ? "trace-value is-added" : "trace-value");
            if (label) item.append(traceElement("small", label));
            stack.append(item);
        });
        if (!state.stack.length) stack.append(traceElement("li", "Празен стек", "trace-empty"));
        const changes = demo.querySelector(".trace-changes");
        changes.replaceChildren();
        if (removed.length) {
            changes.append(traceElement("p", "Премахнати / заменени:"));
            removed.slice().reverse().forEach((value) => changes.append(traceElement("span", String(value), "trace-removed")));
        } else changes.append(traceElement("p", position ? "Няма премахнати стойности." : "Преди първата инструкция."));

        const frames = demo.querySelector(".trace-frames");
        frames.replaceChildren();
        state.frames.slice().reverse().forEach((frame, index) => {
            const isNew = previous && !previous.frames.some((old) => old.id === frame.id);
            const card = document.createElement("div");
            card.className = "trace-frame" + (index === 0 ? " is-current" : "");
            card.append(traceElement("strong", frame.name));
            if (index === 0) card.append(traceElement("small", "Текущ кадър"));
            if (isNew) card.append(traceElement("small", "Нов кадър"));
            card.append(traceElement("p", frame.locals.length ? frame.locals.map((local, i) => `[${i}] ${local}`).join("; ") : "Няма параметри и локални променливи."));
            if (frame.returnTo !== null) card.append(traceElement("p", `Връщане към адрес ${frame.returnTo}`));
            frames.append(card);
        });
        const removedFrames = previous ? previous.frames.filter((frame) => !state.frames.some((current) => current.id === frame.id)) : [];
        demo.querySelector(".trace-frame-change").textContent = removedFrames.length
            ? `Премахнат кадър: ${removedFrames.map((frame) => frame.name).join(", ")}.`
            : "";
        const heap = demo.querySelector(".trace-heap");
        heap.replaceChildren();
        if (state.heap) {
            heap.append(traceElement("strong", "Heap · масив #0 (char[6])"));
            heap.append(traceElement("p", state.heap.join(", ")));
        }
        demo.querySelector(".trace-output code").textContent = state.output;
        demo.querySelector(".trace-output").classList.toggle("has-output", Boolean(state.output));
        demo.querySelector(".trace-explanation").textContent = state.note;
        slider.value = position;
        demo.querySelector("output").textContent = `${position} / ${trace.states.length - 1}`;
        demo.querySelector('[data-action="previous"]').disabled = position === 0;
        const atEnd = position === trace.states.length - 1;
        demo.querySelector('[data-action="next"]').disabled = atEnd;
        play.disabled = atEnd;
        if (atEnd) pause();
    }

    demo.querySelector('[data-action="reset"]').addEventListener("click", () => {
        pause();
        position = 0;
        render();
    });
    demo.querySelector('[data-action="previous"]').addEventListener("click", () => {
        pause();
        position = Math.max(0, position - 1);
        render();
    });
    demo.querySelector('[data-action="next"]').addEventListener("click", () => {
        pause();
        position = Math.min(trace.states.length - 1, position + 1);
        render();
    });
    slider.addEventListener("input", () => {
        pause();
        position = Number(slider.value);
        render();
    });
    play.addEventListener("click", () => {
        if (timer !== null) {
            pause();
            return;
        }
        play.textContent = "Ⅱ Пауза";
        play.setAttribute("aria-pressed", "true");
        timer = setInterval(() => {
            position = Math.min(trace.states.length - 1, position + 1);
            render();
        }, 1100);
    });
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) pause();
    });
    window.addEventListener("pagehide", pause);
    render();
});
