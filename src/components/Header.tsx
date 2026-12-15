import React from "react";
import { NescafeLogo } from "@/components/NescafeLogo";

type Props = object;

export default function Header({}: Props) {
  return (
    <header className="-mb-28 flex justify-center py-4">
      <NescafeLogo className="z-10 h-20 cursor-pointer text-[#3B2A22]" />
    </header>
  );
}
