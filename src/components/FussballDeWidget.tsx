"use client";

import { useEffect, useRef, useState } from "react";

interface FussballDeWidgetProps {
  dataId: string;
  dataType: "team-matches" | "table" | "squad";
  className?: string;
}

declare global {
  interface Window {
    _fussballdeWidgetsReady?: boolean;
  }
}

/**
 * Loads the fussball.de widgets.js script globally (once).
 * Returns a promise that resolves when the script is ready.
 */
function loadWidgetScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window._fussballdeWidgetsReady) {
      resolve();
      return;
    }

    const existing = document.querySelector(
      'script[src="https://www.fussball.de/widgets.js"]'
    ) as HTMLScriptElement | null;

    if (existing) {
      if (existing.dataset.loaded === "true") {
        window._fussballdeWidgetsReady = true;
        resolve();
        return;
      }
      existing.addEventListener("load", () => {
        window._fussballdeWidgetsReady = true;
        resolve();
      });
      existing.addEventListener("error", reject);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://www.fussball.de/widgets.js";
    script.type = "text/javascript";
    script.async = true;
    script.onload = () => {
      script.dataset.loaded = "true";
      window._fussballdeWidgetsReady = true;
      resolve();
    };
    script.onerror = () =>
      reject(new Error("Failed to load fussball.de widget script"));
    document.head.appendChild(script);
  });
}

export default function FussballDeWidget({
  dataId,
  dataType,
  className = "",
}: FussballDeWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [scriptError, setScriptError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function initWidget() {
      try {
        await loadWidgetScript();
        if (cancelled) return;

        // The widgets.js script auto-scans for .fussballde_widget divs
        // on DOMContentLoaded. For SPA navigation, we need to re-trigger
        // the scan after our component mounts.

        // Use a MutationObserver to detect when fussball.de has modified
        // our widget div (added content, classes, or child elements)
        const widgetDiv = containerRef.current?.querySelector(".fussballde_widget");
        if (widgetDiv) {
          const observer = new MutationObserver(() => {
            // fussball.de has started rendering into our div
            if (!cancelled) setLoading(false);
            observer.disconnect();
          });
          observer.observe(widgetDiv, {
            childList: true,
            subtree: true,
            attributes: true,
          });

          // Also observe the container for iframe injection
          const containerObserver = new MutationObserver(() => {
            if (!cancelled) setLoading(false);
            containerObserver.disconnect();
          });
          if (containerRef.current) {
            containerObserver.observe(containerRef.current, {
              childList: true,
              subtree: true,
            });
          }

          // Re-trigger DOMContentLoaded so widgets.js re-scans the DOM
          // This is needed for SPA client-side navigation
          window.dispatchEvent(new Event("DOMContentLoaded"));

          // Fallback: hide spinner after 5 seconds regardless
          // (the widget might show its own error like "domain mismatch")
          setTimeout(() => {
            if (!cancelled) setLoading(false);
            observer.disconnect();
            containerObserver.disconnect();
          }, 5000);
        }
      } catch {
        if (!cancelled) {
          setLoading(false);
          setScriptError(true);
        }
      }
    }

    initWidget();

    return () => {
      cancelled = true;
    };
  }, [dataId, dataType]);

  return (
    <div
      ref={containerRef}
      className={`w-full rounded-xl overflow-hidden bg-club-dark border border-club-dark-lighter p-4 md:p-6 ${className}`}
    >
      {loading && (
        <div className="flex items-center justify-center py-16">
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-[3px] border-club-red border-t-transparent rounded-full animate-spin" />
            <p className="font-body text-sm text-club-gray-light">
              Widget wird geladen...
            </p>
          </div>
        </div>
      )}

      {scriptError && (
        <div className="flex items-center justify-center py-16">
          <div className="flex flex-col items-center gap-4 text-center px-4">
            <p className="font-body text-club-gray-light">
              Das fussball.de Script konnte nicht geladen werden.
            </p>
            <a
              href="https://www.fussball.de"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-sm text-club-red hover:text-club-red-light transition-colors uppercase tracking-wider"
            >
              Direkt auf fussball.de ansehen
            </a>
          </div>
        </div>
      )}

      {/* The fussball.de widgets.js script scans for elements with
          class "fussballde_widget" and renders content directly into them */}
      <div
        className="fussballde_widget"
        data-id={dataId}
        data-type={dataType}
        style={{ width: "100%" }}
      />
    </div>
  );
}
