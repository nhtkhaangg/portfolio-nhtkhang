"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { PhotoCardItem } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

interface PhotoCardProps {
  card: PhotoCardItem;
  index: number;
}

function PhotoCard({ card, index }: PhotoCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = React.useState(false);
  const [isPinned, setIsPinned] = React.useState(false);
  const [isDragging, setIsDragging] = React.useState(false);
  const wasDraggedRef = React.useRef(false);

  const isFlipped = isHovered || isPinned;
  const zIndex = isDragging ? 50 : isFlipped ? 35 : card.baseZIndex;

  return (
    <motion.div
      style={{ zIndex }}
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: card.offsetY + 36, scale: 0.92, rotate: 8 }
      }
      animate={{ opacity: 1, y: card.offsetY, scale: 1, rotate: 0 }}
      transition={
        prefersReducedMotion
          ? { duration: 0.2 }
          : {
              type: "spring",
              stiffness: 250,
              damping: 20,
              delay: index * 0.075,
            }
      }
      className={cn(
        "relative aspect-[19/20] w-[108px] shrink-0 sm:w-[164px] md:w-[196px]",
        index !== 0 && "-ml-3 sm:-ml-5 md:-ml-6"
      )}
    >
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={card.alt + " — " + card.date + ", " + card.location + ": " + card.caption}
        drag
        dragSnapToOrigin
        dragElastic={0.45}
        dragTransition={{ bounceStiffness: 320, bounceDamping: 22 }}
        whileDrag={{ scale: 1.04, cursor: "grabbing" }}
        onDragStart={() => {
          wasDraggedRef.current = true;
          setIsDragging(true);
        }}
        onDragEnd={() => {
          setIsDragging(false);
          window.setTimeout(() => {
            wasDraggedRef.current = false;
          }, 0);
        }}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") {
            setIsHovered(true);
          }
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") {
            setIsHovered(false);
            setIsPinned(false);
          }
        }}
        onClick={() => {
          if (wasDraggedRef.current) {
            wasDraggedRef.current = false;
            return;
          }
          if (!isHovered) {
            setIsPinned((prev) => !prev);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsPinned((prev) => !prev);
          }
        }}
        animate={{
          y: isFlipped && !isDragging ? -6 : 0,
          scale: isFlipped && !isDragging ? 1.02 : 1,
          rotate: isDragging
            ? card.rotation * 1.25
            : isFlipped
              ? card.rotation * 0.25
              : card.rotation,
        }}
        transition={
          prefersReducedMotion
            ? { duration: 0.15 }
            : { type: "spring", stiffness: 320, damping: 24 }
        }
        style={{ perspective: 1000 }}
        className="h-full w-full cursor-grab touch-none rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:cursor-grabbing"
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.15 }
              : { type: "spring", stiffness: 260, damping: 22 }
          }
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-full w-full"
        >
          <div
            style={{ backfaceVisibility: "hidden" }}
            className="absolute inset-0 overflow-hidden rounded-2xl border border-black/10 bg-muted shadow-[0_10px_28px_-10px_rgba(0,0,0,0.3)] dark:border-white/15 dark:shadow-[0_14px_32px_-12px_rgba(0,0,0,0.65)]"
          >
            <Image
              src={card.src}
              alt={card.alt}
              fill
              loading="eager"
              draggable={false}
              sizes="(max-width: 640px) 108px, (max-width: 768px) 164px, 196px"
              className="pointer-events-none object-cover select-none"
            />
          </div>

          <div
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-2xl border border-black/10 bg-white px-2.5 text-center shadow-[0_12px_30px_-10px_rgba(0,0,0,0.22)] dark:border-white/15 dark:bg-zinc-900"
          >
            <span className="text-[10px] sm:text-xs text-muted-foreground">
              {card.date}
            </span>
            <span className="text-[11px] sm:text-sm font-medium text-foreground">
              {card.location}
            </span>
            <span className="text-[10px] sm:text-xs leading-snug text-muted-foreground">
              {card.caption}
            </span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function PhotoStack({ cards }: { cards: PhotoCardItem[] }) {
  return (
    <div className="-mx-2 mt-6 flex items-center justify-center py-5 sm:-mx-12 md:-mx-16">
      {cards.map((card, index) => (
        <PhotoCard key={card.src} card={card} index={index} />
      ))}
    </div>
  );
}
