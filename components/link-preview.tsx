"use client";

import * as React from "react";
import Image from "next/image";
import * as HoverCardPrimitive from "@radix-ui/react-hover-card";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/utils";

interface LinkPreviewProps {
  children: React.ReactNode;
  url: string;
  previewSrc: string;
  previewAlt: string;
  className?: string;
}

export function LinkPreview({
  children,
  url,
  previewSrc,
  previewAlt,
  className,
}: LinkPreviewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = React.useState(false);
  const x = useMotionValue(0);
  const translateX = useSpring(x, { stiffness: 220, damping: 20 });

  function handleMouseMove(event: React.MouseEvent<HTMLAnchorElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const offsetFromCenter = (event.clientX - rect.left - rect.width / 2) / 2;
    x.set(Math.max(-44, Math.min(44, offsetFromCenter)));
  }

  return (
    <HoverCardPrimitive.Root
      open={isOpen}
      onOpenChange={setIsOpen}
      openDelay={60}
      closeDelay={120}
    >
      <HoverCardPrimitive.Trigger asChild>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          onMouseMove={handleMouseMove}
          className={cn(className)}
        >
          {children}
        </a>
      </HoverCardPrimitive.Trigger>

      <AnimatePresence>
        {isOpen && (
          <HoverCardPrimitive.Portal forceMount>
            <HoverCardPrimitive.Content
              forceMount
              side="top"
              align="start"
              sideOffset={12}
              className="pointer-events-none z-50 border-0 bg-transparent p-0 shadow-none outline-none"
            >
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 12, scale: 0.72 }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: prefersReducedMotion
                    ? { duration: 0.12 }
                    : { type: "spring", stiffness: 280, damping: 22 },
                }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0, transition: { duration: 0.1 } }
                    : {
                        opacity: 0,
                        y: 8,
                        scale: 0.88,
                        transition: { duration: 0.14 },
                      }
                }
                style={{ x: prefersReducedMotion ? 0 : translateX }}
                className="rounded-xl bg-white p-1 shadow-[0_20px_44px_-12px_rgba(0,0,0,0.35)] ring-1 ring-black/10 dark:bg-zinc-900 dark:ring-white/15"
              >
                <div className="relative h-[135px] w-[240px] overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={previewSrc}
                    alt={previewAlt}
                    fill
                    loading="eager"
                    sizes="240px"
                    className="object-cover object-top"
                  />
                </div>
              </motion.div>
            </HoverCardPrimitive.Content>
          </HoverCardPrimitive.Portal>
        )}
      </AnimatePresence>
    </HoverCardPrimitive.Root>
  );
}
