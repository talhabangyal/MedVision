"use client";
import { Suspense, useEffect } from "react";
import { usePathname } from "next/navigation";
import "aos/dist/aos.css";
function isReactHydrated(el) {
    for (const key in el) {
        if (key.startsWith("__reactFiber$") || key.startsWith("__reactProps$")) {
            return true;
        }
    }
    return false;
}
function AOSProviderInner() {
    const pathname = usePathname();
    useEffect(() => {
        if (typeof window === "undefined" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }
        let cancelled = false;
        const pendingTimers = new Set();
        const triggerAnimate = (el, attempt = 0) => {
            if (cancelled)
                return;
            // Never mutate DOM attributes before React finishes hydrating this specific node
            if (isReactHydrated(el) || attempt >= 50) {
                el.classList.add("aos-animate");
                el.setAttribute("data-aos-animated", "true");
                return;
            }
            const timer = window.setTimeout(() => {
                pendingTimers.delete(timer);
                triggerAnimate(el, attempt + 1);
            }, 45);
            pendingTimers.add(timer);
        };
        const io = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    io.unobserve(entry.target);
                    triggerAnimate(entry.target);
                }
            }
        }, {
            rootMargin: "0px 0px -30px 0px",
            threshold: 0.01,
        });
        const observeElement = (el) => {
            if (el.getAttribute("data-aos-animated") === "true")
                return;
            io.observe(el);
        };
        const scanElements = (root = document) => {
            const nodes = root.querySelectorAll("[data-aos]");
            nodes.forEach(observeElement);
        };
        scanElements();
        // Watch only newly inserted Element nodes (e.g. FAQ category filter changes)
        const mo = new MutationObserver((mutations) => {
            for (const mutation of mutations) {
                for (let i = 0; i < mutation.addedNodes.length; i++) {
                    const node = mutation.addedNodes[i];
                    if (node.nodeType === 1) {
                        const elem = node;
                        if (elem.hasAttribute("data-aos")) {
                            observeElement(elem);
                        }
                        scanElements(elem);
                    }
                }
            }
        });
        mo.observe(document.body, { childList: true, subtree: true });
        return () => {
            cancelled = true;
            io.disconnect();
            mo.disconnect();
            pendingTimers.forEach((id) => window.clearTimeout(id));
            pendingTimers.clear();
        };
    }, [pathname]);
    return null;
}

export function AOSProvider() {
    return (
        <Suspense fallback={null}>
            <AOSProviderInner />
        </Suspense>
    );
}
