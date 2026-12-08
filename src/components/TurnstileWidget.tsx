"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: "light" | "dark" | "auto";
          action?: string;
          appearance?: "always" | "execute" | "interaction-only";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: (errorCode?: string) => void;
          "before-interactive-callback"?: () => void;
          "after-interactive-callback"?: () => void;
        },
      ) => string | number;
      reset: (widgetId: string | number) => void;
      remove?: (widgetId: string | number) => void;
    };
  }
}

let scriptPromise: Promise<void> | null = null;

function loadTurnstileScript() {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.turnstile) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<void>((resolve, reject) => {
    const existingScript = document.getElementById("turnstile-script") as HTMLScriptElement | null;
    if (existingScript) {
      if (window.turnstile) {
        resolve();
        return;
      }
      existingScript.addEventListener("load", () => resolve(), { once: true });
      existingScript.addEventListener("error", () => {
        scriptPromise = null;
        reject(new Error("Turnstile failed to load"));
      }, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.id = "turnstile-script";
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error("Turnstile failed to load"));
    };
    document.head.appendChild(script);
  });

  return scriptPromise;
}

type TurnstileWidgetProps = {
  onVerify: (token: string) => void;
  onExpire?: () => void;
  onError?: (errorCode?: string) => void;
  appearance?: "always" | "execute" | "interaction-only";
  action?: string;
  className?: string;
};

export default function TurnstileWidget({
  onVerify,
  onExpire,
  onError,
  appearance = "interaction-only",
  action = "login",
  className = "",
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | number | null>(null);
  const [isInteractive, setIsInteractive] = useState(appearance === "always");
  const [loadError, setLoadError] = useState(false);
  const onVerifyRef = useRef(onVerify);
  const onExpireRef = useRef(onExpire);
  const onErrorRef = useRef(onError);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  onVerifyRef.current = onVerify;
  onExpireRef.current = onExpire;
  onErrorRef.current = onError;

  useEffect(() => {
    if (!siteKey || !containerRef.current) return;

    let cancelled = false;
    setLoadError(false);

    loadTurnstileScript()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) return;

        if (widgetIdRef.current !== null && window.turnstile.remove) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            // ignore
          }
          widgetIdRef.current = null;
        }

        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme: "dark",
          appearance,
          action,
          callback: (token) => {
            setLoadError(false);
            onVerifyRef.current(token);
          },
          "expired-callback": () => {
            onExpireRef.current?.();
            if (widgetIdRef.current !== null && window.turnstile) {
              try {
                window.turnstile.reset(widgetIdRef.current);
              } catch {
                // ignore
              }
            }
          },
          "error-callback": (errorCode) => {
            setLoadError(true);
            onErrorRef.current?.(errorCode);
          },
          "before-interactive-callback": () => {
            setIsInteractive(true);
          },
          "after-interactive-callback": () => {
            setIsInteractive(false);
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError(true);
          onErrorRef.current?.("script-load-failed");
        }
      });

    return () => {
      cancelled = true;
      if (widgetIdRef.current !== null && window.turnstile?.remove) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // ignore
        }
      }
      widgetIdRef.current = null;
    };
  }, [siteKey, appearance, action]);

  if (!siteKey) {
    return (
      <p className="rounded-lg bg-amber-500/10 px-3 py-2 text-center text-xs text-amber-200 ring-1 ring-amber-500/30">
        CAPTCHA belum dikonfigurasi.
      </p>
    );
  }

  return (
    <div className={`${isInteractive ? "my-3" : "my-0"} ${className}`}>
      {isInteractive && (
        <p className="mb-2 text-center text-xs text-amber-300/90 font-medium">
          🛡️ Verifikasi keamanan diperlukan untuk melanjutkan:
        </p>
      )}
      {loadError && (
        <p className="mb-2 text-center text-xs text-amber-300/90">
          Verifikasi Cloudflare gagal dimuat. Nonaktifkan adblocker/Brave Shield jika memblokir challenges.cloudflare.com.
        </p>
      )}
      {/* Jangan sembunyikan container dengan h-0/opacity-0 agar IntersectionObserver Turnstile tetap berjalan */}
      <div ref={containerRef} className="flex justify-center" />
    </div>
  );
}
