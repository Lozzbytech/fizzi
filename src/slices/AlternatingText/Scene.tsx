"use client";

import { Environment } from "@react-three/drei";
import { useRef, useState } from "react";
import { Group } from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import FloatingCan from "@/components/FloatingCan";
import { SodaCanProps } from "@/components/SodaCan";
import { useMediaQuery } from "@/hooks/useMediaQuery";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = object;

const FLAVORS: SodaCanProps["flavor"][] = [
  "blackCherry",
  "grape",
  "lemonLime",
  "strawberryLemonade",
  "watermelon",
];

export default function Scene({}: Props) {
  const canRef = useRef<Group>(null);
  const [flavorIndex, setFlavorIndex] = useState(0);
  const flavorIndexRef = useRef(0);
  const isDesktop = useMediaQuery("(min-width: 768px)", true);

  const bgColors = ["#FFA6B5", "#E9CFF6", "#CBEF9A"];

  useGSAP(
    () => {
      if (!canRef.current) return;

      const sections = gsap.utils.toArray(".alternating-section");

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".alternating-text-view",
          endTrigger: ".alternating-text-container",
          pin: true,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          // Swap the single can's flavor as the section scrolls
          onUpdate: (self) => {
            const index = Math.min(
              FLAVORS.length - 1,
              Math.floor(self.progress * FLAVORS.length),
            );
            if (index !== flavorIndexRef.current) {
              flavorIndexRef.current = index;
              setFlavorIndex(index);
            }
          },
        },
      });

      sections.forEach((_, index) => {
        if (!canRef.current) return;
        if (index === 0) return;

        const isOdd = index % 2 !== 0;

        const xPosition = isDesktop ? (isOdd ? "-1" : "1") : 0;
        const yRotation = isDesktop ? (isOdd ? ".4" : "-.4") : 0;
        scrollTl
          .to(canRef.current.position, {
            x: xPosition,
            ease: "circ.inOut",
            delay: 0.5,
          })
          .to(
            canRef.current.rotation,
            {
              y: yRotation,
              ease: "back.inOut",
            },
            "<",
          )
          .to(".alternating-text-container", {
            backgroundColor: gsap.utils.wrap(bgColors, index),
          });
      });
    },
    { dependencies: [isDesktop] },
  );

  return (
    <group
      ref={canRef}
      position-x={isDesktop ? 1 : 0}
      position-z={-2}
      rotation-y={isDesktop ? -0.3 : 0}
    >
      <FloatingCan flavor={FLAVORS[flavorIndex]} scale={2.5} />
      <Environment files={"/hdr/lobby.hdr"} environmentIntensity={1.5} />
    </group>
  );
}
