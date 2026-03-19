const form = document.getElementById("freezeForm");
const sampleBtn = document.getElementById("sampleBtn");
const copyWalletBtn = document.getElementById("copyWallet");
const walletAddress = document.getElementById("walletAddress").textContent.trim();

const outputs = {
  scope: document.getElementById("scope"),
  defer: document.getElementById("defer"),
  riskNote: document.getElementById("riskNote"),
  message: document.getElementById("message"),
};

const sampleData = {
  project: "Launch sprint retainer",
  goal: "Ship the launch-ready assets by Friday",
  asks: [
    "Finalize landing page hero",
    "Approve ad copy",
    "Resize social image set",
    "Clean dashboard naming",
    "Polish internal SOP notes",
  ].join("\n"),
  mustShip: "Anything directly tied to launch traffic",
  constraint: "Only one review window remains before launch",
  risk: "Launch slips and quality gets diluted across too many tasks",
};

function toItems(raw) {
  return raw
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildFreeze(values) {
  const items = toItems(values.asks);
  const frozen = items.slice(0, 3);
  const deferred = items.slice(3);

  outputs.scope.textContent = [
    `Delivery goal: ${values.goal || "No delivery goal entered yet."}`,
    `Must-ship rule: ${values.mustShip || "No must-ship rule entered yet."}`,
    frozen.length > 0
      ? frozen.map((item, index) => `${index + 1}. ${item}`).join("\n")
      : "1. Add project asks to generate the frozen scope.",
  ].join("\n");

  outputs.defer.textContent =
    deferred.length > 0
      ? deferred.map((item) => `- ${item}`).join("\n")
      : "- No deferred work yet.";

  outputs.riskNote.textContent = [
    `Project: ${values.project || "No project entered yet."}`,
    `Constraint: ${values.constraint || "No constraint entered yet."}`,
    `If scope keeps drifting, ${values.risk || "delivery quality will drop"}.`,
    `Recommendation: freeze to the must-ship lane first and hold everything else until capacity opens.`,
  ].join("\n");

  outputs.message.textContent = [
    `For ${values.project || "this project"}, I am freezing the current scope so the most important work lands first.`,
    ``,
    `Frozen scope: ${frozen.join(", ") || "no frozen items yet"}.`,
    `Deferred for later: ${deferred.join(", ") || "nothing deferred yet"}.`,
    ``,
    `Given ${values.constraint || "current constraints"}, this is the cleanest path to protect ${values.goal || "the delivery goal"} and avoid ${values.risk || "avoidable scope drift"}.`,
  ].join("\n");
}

function readForm() {
  const data = new FormData(form);
  return {
    project: String(data.get("project") || "").trim(),
    goal: String(data.get("goal") || "").trim(),
    asks: String(data.get("asks") || "").trim(),
    mustShip: String(data.get("mustShip") || "").trim(),
    constraint: String(data.get("constraint") || "").trim(),
    risk: String(data.get("risk") || "").trim(),
  };
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    const original = button.textContent;
    button.textContent = "Copied";
    window.setTimeout(() => {
      button.textContent = original;
    }, 1200);
  } catch {
    button.textContent = "Copy failed";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  buildFreeze(readForm());
});

sampleBtn.addEventListener("click", () => {
  Object.entries(sampleData).forEach(([key, value]) => {
    const field = document.getElementById(key);
    if (field) {
      field.value = value;
    }
  });
  buildFreeze(sampleData);
});

copyWalletBtn.addEventListener("click", () => {
  copyText(walletAddress, copyWalletBtn);
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-copy");
    const block = outputs[key];
    if (block) {
      copyText(block.textContent, button);
    }
  });
});

buildFreeze(sampleData);
