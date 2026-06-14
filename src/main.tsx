import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";
import { videoManager } from "./lib/videoManager";
import { runIdleTask } from "./lib/scheduler";
import WebVitalsReporter from "./components/performance/WebVitalsReporter";

// Defer non-critical startup work to improve responsiveness during first input.
runIdleTask(() => {
  videoManager.init();
});

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <WebVitalsReporter />
    <App />
  </HelmetProvider>
);
