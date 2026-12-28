// Entry script for the replicated page.
import { mount } from "./src/components/header.js";

const meta = { source: "clipboard", replicatedAt: new Date().toISOString() };
document.documentElement.dataset.prism = "ready";

mount();
console.info("PRISM replica ready", meta);
