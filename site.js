"use strict";

// Without enhancement, all four steps remain readable in order.
const workflow = document.querySelector(".stage-explorer");

if (workflow) {
  const controls = workflow.querySelector(".stage-buttons");
  const buttons = [...controls.querySelectorAll("button[aria-controls]")];
  const panels = buttons.map((button) => document.getElementById(button.getAttribute("aria-controls")));

  if (buttons.length && panels.every((panel) => panel && workflow.contains(panel))) {
    const showStage = (selected) => {
      buttons.forEach((button, index) => {
        const active = index === selected;
        button.setAttribute("aria-pressed", String(active));
        panels[index].hidden = !active;
      });
    };

    showStage(0);
    buttons.forEach((button, index) => button.addEventListener("click", () => showStage(index)));
    workflow.classList.add("enhanced");
    controls.hidden = false;
  }
}
