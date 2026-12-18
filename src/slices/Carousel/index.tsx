"use client";

import React from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { Center, Environment, View } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import { Group } from "three";
import gsap from "gsap";

import FloatingCan from "@/components/FloatingCan";
import { SodaCanProps } from "@/components/SodaCan";
import { WavyCircles } from "./WavyCircles";
import { content } from "@/content";

const SPINS_ON_CHANGE = 8;
const FLAVORS: {
  flavor: SodaCanProps["flavor"];
  color: string;
  name: string;
}[] = [
  { flavor: "blackCherry", color: "#8C5A2B", name: "Classic Latte" },
  { flavor: "grape", color: "#2E5E3A", name: "Irish Cream" },
  { flavor: "lemonLime", color: "#6B3B2C", name: "Rich Mocha" },
  {
    flavor: "strawberryLemonade",
    color: "#4A3423",
    name: "Vanilla Cold Brew",
  },
  { flavor: "watermelon", color: "#B5732E", name: "Caramel Macchiato" },
];

/**
 * Props for `Carousel`.
 */
export type CarouselProps = SliceComponentProps<Content.CarouselSlice>;

/**
 * Component for "Carousel" Slices.
 */
const SWIPE_THRESHOLD = 50;
const WHEEL_THRESHOLD = 20;
const WHEEL_COOLDOWN = 600;

const Carousel = ({ slice }: CarouselProps) => {
  const [currentFlavorIndex, setCurrentFlavorIndex] = useState(0);
  const sodaCanRef = useRef<Group>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Swipe handling lives on `window` (capture phase) and is scoped to the
  // section's bounds, so it works regardless of the R3F <View> or any overlay
  // (e.g. the drei <Loader />) sitting on top of the carousel.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let startX: number | null = null;
    let lastWheelTime = 0;

    const isInside = (x: number, y: number) => {
      const rect = el.getBoundingClientRect();
      return (
        x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom
      );
    };

    // Touch / mouse drag ("swipe")
    const onPointerDown = (e: PointerEvent) => {
      if (isInside(e.clientX, e.clientY)) startX = e.clientX;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (startX === null) return;
      const deltaX = e.clientX - startX;
      startX = null;
      if (Math.abs(deltaX) < SWIPE_THRESHOLD) return;
      // Swipe left -> next flavor, swipe right -> previous flavor
      changeFlavor(
        deltaX < 0 ? currentFlavorIndex - 1 : currentFlavorIndex + 1,
      );
    };

    const onPointerCancel = () => {
      startX = null;
    };

    // Trackpad two-finger horizontal swipe ("wheel")
    const onWheel = (e: WheelEvent) => {
      if (!isInside(e.clientX, e.clientY)) return;
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      if (Math.abs(e.deltaX) < WHEEL_THRESHOLD) return;
      const now = Date.now();
      if (now - lastWheelTime < WHEEL_COOLDOWN) return;
      lastWheelTime = now;
      changeFlavor(
        e.deltaX > 0 ? currentFlavorIndex + 1 : currentFlavorIndex - 1,
      );
    };

    window.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("pointerup", onPointerUp, true);
    window.addEventListener("pointercancel", onPointerCancel, true);
    window.addEventListener("wheel", onWheel, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("pointerup", onPointerUp, true);
      window.removeEventListener("pointercancel", onPointerCancel, true);
      window.removeEventListener("wheel", onWheel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentFlavorIndex]);

  function changeFlavor(index: number) {
    if (!sodaCanRef.current) return;

    const nextIndex = (index + FLAVORS.length) % FLAVORS.length;

    const tl = gsap.timeline();

    tl.to(
      sodaCanRef.current.rotation,
      {
        y:
          index > currentFlavorIndex
            ? `-=${Math.PI * 2 * SPINS_ON_CHANGE}`
            : `+=${Math.PI * 2 * SPINS_ON_CHANGE}`,
        ease: "power2.inOut",
        duration: 1,
      },
      0,
    )
      .to(
        ".background, .wavy-circles-outer, .wavy-circles-inner",
        {
          backgroundColor: FLAVORS[nextIndex].color,
          fill: FLAVORS[nextIndex].color,
          ease: "power2.inOut",
          duration: 1,
        },
        0,
      )
      .to(".text-wrapper", { duration: 0.2, y: -10, opacity: 0 }, 0)
      .to({}, { onStart: () => setCurrentFlavorIndex(nextIndex) }, 0.5)
      .to(".text-wrapper", { duration: 0.2, y: 0, opacity: 1 }, 0.7);
  }

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="carousel relative grid h-screen touch-pan-y grid-rows-[auto,4fr,auto] justify-center overflow-hidden bg-white py-12 text-white"
    >
      <div className="background pointer-events-none absolute inset-0 bg-[#8C5A2B] opacity-50" />

      <WavyCircles className="absolute left-1/2 top-1/2 h-[120vmin] -translate-x-1/2 -translate-y-1/2 text-[#8C5A2B]" />

      <h2 className="relative text-center text-5xl font-bold">
        {content.carousel.heading}
      </h2>

      <div className="flex items-center justify-center">
        {/* Can */}
        <View className="h-[70vmin] w-[80vmin] min-h-40">
          <Center position={[0, 0, 0]}>
            <FloatingCan
              ref={sodaCanRef}
              floatIntensity={0.3}
              rotationIntensity={1}
              flavor={FLAVORS[currentFlavorIndex].flavor}
              scale={3.0}
            />
          </Center>

          <Environment
            files="/hdr/lobby.hdr"
            environmentIntensity={0.6}
            environmentRotation={[0, 3, 0]}
          />
          <directionalLight intensity={6} position={[0, 1, 1]} />
        </View>
      </div>

      <div className="text-area relative mx-auto text-center">
        <div className="text-wrapper text-4xl font-medium">
          <p>{FLAVORS[currentFlavorIndex].name}</p>
        </div>
      </div>

      <button
        type="button"
        aria-label="Previous flavour"
        onClick={() => changeFlavor(currentFlavorIndex - 1)}
        className="absolute left-4 top-1/2 z-40 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/50 md:left-8 md:h-14 md:w-14"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 md:h-7 md:w-7"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Next flavour"
        onClick={() => changeFlavor(currentFlavorIndex + 1)}
        className="absolute right-4 top-1/2 z-40 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/50 md:right-8 md:h-14 md:w-14"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 md:h-7 md:w-7"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </section>
  );
};

export default Carousel;