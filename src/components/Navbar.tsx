import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { animate, m, useDragControls, useMotionValue } from "framer-motion";
import { preloadAllRoutes, ROUTE_PRELOADERS } from "../data/routes";
import { useLanguage } from "../i18n-context";

const NAV_PATHS = ["/", "/projects", "/about"] as const;

const PILL_TRANSITION = {
  type: "spring",
  stiffness: 400,
  damping: 30,
} as const;

const WIDTH_TRANSITION = {
  type: "spring",
  stiffness: 500,
  damping: 35,
} as const;

interface TabRect {
  left: number;
  width: number;
}

function findClosestTabIndex(rects: TabRect[], pillCenterX: number): number {
  let closestIndex = 0;
  let minDistance = Infinity;

  rects.forEach((rect, index) => {
    const center = rect.left + rect.width / 2;
    const distance = Math.abs(pillCenterX - center);
    if (distance < minDistance) {
      minDistance = distance;
      closestIndex = index;
    }
  });

  return closestIndex;
}

function Navbar() {
  const { t } = useLanguage();
  const NAV_LINKS = [
    { name: t.nav.home, path: NAV_PATHS[0] },
    { name: t.nav.projects, path: NAV_PATHS[1] },
    { name: t.nav.about, path: NAV_PATHS[2] },
  ] as const;
  const location = useLocation();
  const navigate = useNavigate();
  const dragControls = useDragControls();

  const navRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const rectsRef = useRef<TabRect[]>([]);
  const isDraggingRef = useRef(false);
  const suppressClickRef = useRef(false);
  const dragTargetIndexRef = useRef<number | null>(null);
  const prevActiveIndexRef = useRef<number | null>(null);

  const [rects, setRects] = useState<TabRect[]>([]);
  const [dragTargetPath, setDragTargetPath] = useState<string | null>(null);

  const pillX = useMotionValue(0);
  const pillWidth = useMotionValue(0);

  const activeIndex = useMemo(() => {
    const idx = NAV_PATHS.findIndex((path) => path === location.pathname);
    return idx >= 0 ? idx : 0;
  }, [location.pathname]);

  const activeIndexRef = useRef(activeIndex);

  useLayoutEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const measureTabs = useCallback(() => {
    const nextRects = NAV_PATHS.map((_, index) => {
      const el = tabRefs.current[index];
      if (!el) return { left: 0, width: 0 };
      return {
        left: el.offsetLeft,
        width: el.offsetWidth,
      };
    });

    if (!nextRects.every((r) => r.width > 0)) return;

    const prev = rectsRef.current;
    const unchanged =
      prev.length === nextRects.length &&
      prev.every(
        (r, i) =>
          r.left === nextRects[i].left && r.width === nextRects[i].width,
      );
    if (unchanged) return;

    if (prev.length === 0) {
      const initialRect = nextRects[activeIndexRef.current];
      if (initialRect) {
        pillX.jump(initialRect.left);
        pillWidth.jump(initialRect.width);
      }
    }

    rectsRef.current = nextRects;
    setRects(nextRects);
  }, [pillX, pillWidth]);

  useLayoutEffect(() => {
    measureTabs();
  }, [measureTabs]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    const observer = new ResizeObserver(measureTabs);
    observer.observe(navEl);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measureTabs();
    });

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [measureTabs]);

  useLayoutEffect(() => {
    const targetRect = rects[activeIndex];
    if (!targetRect || isDraggingRef.current) return;

    if (
      prevActiveIndexRef.current === null ||
      prevActiveIndexRef.current === activeIndex
    ) {
      prevActiveIndexRef.current = activeIndex;
      pillX.jump(targetRect.left);
      pillWidth.jump(targetRect.width);
      return;
    }

    prevActiveIndexRef.current = activeIndex;
    const xControls = animate(pillX, targetRect.left, PILL_TRANSITION);
    const widthControls = animate(
      pillWidth,
      targetRect.width,
      PILL_TRANSITION,
    );

    return () => {
      xControls.stop();
      widthControls.stop();
    };
  }, [activeIndex, rects, pillX, pillWidth]);

  const dragConstraints = useMemo(() => {
    if (rects.length === 0) return { left: 0, right: 0 };
    const first = rects[0];
    const last = rects[rects.length - 1];
    const minWidth = Math.min(...rects.map((r) => r.width));
    return {
      left: first.left,
      right: last.left + last.width - minWidth,
    };
  }, [rects]);

  const handleDragStart = () => {
    isDraggingRef.current = true;
    suppressClickRef.current = true;
    dragTargetIndexRef.current = activeIndex;
    preloadAllRoutes();
  };

  const handleDrag = () => {
    if (rects.length === 0) return;
    const first = rects[0];
    const last = rects[rects.length - 1];
    const minX = first.left;
    const maxX = last.left + last.width - pillWidth.get();
    pillX.set(Math.min(Math.max(pillX.get(), minX), maxX));
    const pillCenterX = pillX.get() + pillWidth.get() / 2;
    const hoveredIndex = findClosestTabIndex(rects, pillCenterX);

    if (hoveredIndex !== dragTargetIndexRef.current) {
      dragTargetIndexRef.current = hoveredIndex;
      setDragTargetPath(NAV_LINKS[hoveredIndex].path);
      animate(pillWidth, rects[hoveredIndex].width, WIDTH_TRANSITION);
    }
  };

  const handleDragEnd = () => {
    isDraggingRef.current = false;

    if (rects.length === 0) {
      requestAnimationFrame(() => {
        suppressClickRef.current = false;
      });
      return;
    }

    const pillCenterX = pillX.get() + pillWidth.get() / 2;
    const targetIndex = findClosestTabIndex(rects, pillCenterX);
    const targetRect = rects[targetIndex];
    const targetPath = NAV_LINKS[targetIndex].path;

    dragTargetIndexRef.current = null;
    setDragTargetPath(null);

    animate(pillX, targetRect.left, PILL_TRANSITION);
    animate(pillWidth, targetRect.width, PILL_TRANSITION);

    if (targetPath !== location.pathname) {
      navigate(targetPath);
    }

    requestAnimationFrame(() => {
      suppressClickRef.current = false;
    });
  };

  const hasMeasured = rects.length === NAV_LINKS.length;

  return (
    <nav
      ref={navRef}
      aria-label={t.nav.label}
      className="fixed top-5 inset-x-0 mx-auto w-fit z-10 flex justify-center gap-1.5 overflow-hidden p-1.5 bg-white rounded-full shadow-sm text-[14px] select-none animate-nav-enter"
    >
      {hasMeasured && (
        <m.div
          aria-hidden="true"
          initial={false}
          drag="x"
          dragControls={dragControls}
          dragConstraints={dragConstraints}
          dragElastic={0}
          dragMomentum={false}
          onDragStart={handleDragStart}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          style={{ x: pillX, width: pillWidth, touchAction: "none" }}
          className="absolute top-1.5 bottom-1.5 left-0 bg-black/5 border border-zinc-200 rounded-full z-10 will-change-transform cursor-grab active:cursor-grabbing"
        />
      )}

      {NAV_LINKS.map((link, index) => (
        <NavLink
          key={link.path}
          ref={(el) => {
            tabRefs.current[index] = el;
          }}
          to={link.path}
          draggable={false}
          onMouseEnter={() => {
            void ROUTE_PRELOADERS[link.path]?.();
          }}
          onFocus={() => {
            void ROUTE_PRELOADERS[link.path]?.();
          }}
          onPointerDown={(event) => {
            void ROUTE_PRELOADERS[link.path]?.();
            if (link.path === location.pathname) {
              dragControls.start(event);
            }
          }}
          onClick={(event) => {
            if (suppressClickRef.current) {
              event.preventDefault();
            }
          }}
          style={{
            touchAction: link.path === location.pathname ? "none" : undefined,
          }}
          className={({ isActive }) => {
            const isHighlighted = dragTargetPath
              ? dragTargetPath === link.path
              : isActive;

            return `relative px-3 py-1 rounded-full z-20 transition-colors duration-150 ${
              isHighlighted
                ? "text-black"
                : "text-zinc-500 hover:text-zinc-800"
            } ${
              isActive ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"
            }`;
          }}
        >
          <span className="relative z-20">{link.name}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export default Navbar;
