"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect } from "react";
import {
  animate,
  AnimatePresence,
  domMax,
  LazyMotion,
  m,
  MotionConfig,
  useMotionValue,
  useTransform,
} from "motion/react";

export interface SheetItemPreview {
  id: string;
  kindLabel: string;
  title: string;
  location?: string;
  primaryMeta?: string;
  secondaryMeta?: string;
  ctaLabel: string;
  url: string;
  image?: StaticImageData | null;
}

interface MapPinSheetProps {
  item: SheetItemPreview | null;
  onClose: () => void;
}

export function MapPinSheet({ item, onClose }: MapPinSheetProps) {
  const y = useMotionValue(0);
  const backdropOpacity = useTransform(y, [0, 320], [1, 0]);

  useEffect(() => {
    if (!item) return;
    y.stop();
    y.set(0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose, y]);

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax}>
        <AnimatePresence>
          {item ? (
            <div className="pin-sheet-root" role="dialog" aria-modal="true" aria-label={item.title}>
              <m.div
                className="pin-sheet-backdrop"
                style={{ opacity: backdropOpacity }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, pointerEvents: "none" }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                onClick={onClose}
              />

              <m.div
                className="pin-sheet-surface"
                style={{ y }}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%", pointerEvents: "none" }}
                transition={{ type: "spring", duration: 0.38, bounce: 0.12 }}
                drag="y"
                dragConstraints={{ top: 0 }}
                dragElastic={0.2}
                dragMomentum={false}
                onDragEnd={(_event, info) => {
                  if (info.offset.y > 85 || info.velocity.y > 480) {
                    onClose();
                  } else {
                    animate(y, 0, {
                      type: "spring",
                      duration: 0.4,
                      bounce: 0.16,
                      velocity: info.velocity.y,
                    });
                  }
                }}
              >
                <div className="pin-sheet-handle" aria-hidden="true" />

                <div className="pin-sheet-header">
                  <div className="pin-sheet-header-copy">
                    <span className="ds-card-kicker">{item.kindLabel}</span>
                    <h3 className="pin-sheet-title">{item.title}</h3>
                    {item.location ? <div className="pin-sheet-sub">{item.location}</div> : null}
                  </div>

                  <button
                    type="button"
                    className="pin-sheet-close"
                    aria-label="Close details"
                    onPointerDown={(event) => event.stopPropagation()}
                    onClick={onClose}
                  >
                    ×
                  </button>
                </div>

                {item.image ? (
                  <div className="pin-sheet-media">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="100vw"
                      className="card-photo"
                    />
                  </div>
                ) : null}

                <div className="pin-sheet-footer">
                  <div className="peloton-footer-copy">
                    {item.primaryMeta ? <div className="peloton-price">{item.primaryMeta}</div> : null}
                    {item.secondaryMeta ? <div className="peloton-meta">{item.secondaryMeta}</div> : null}
                  </div>

                  <a
                    className="btn-primary pin-sheet-cta"
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onPointerDown={(event) => event.stopPropagation()}
                  >
                    {item.ctaLabel} →
                  </a>
                </div>
              </m.div>
            </div>
          ) : null}
        </AnimatePresence>
      </LazyMotion>
    </MotionConfig>
  );
}
