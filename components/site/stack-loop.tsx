"use client"

import {
  SiNodedotjs,
  SiPostgresql,
  SiMongodb,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiCss,
} from "react-icons/si"

import LogoLoop from "@/components/reactbits/LogoLoop"

const logos = [
  { node: <SiNodedotjs />, title: "Node.js", ariaLabel: "Node.js" },
  { node: <SiPostgresql />, title: "PostgreSQL", ariaLabel: "PostgreSQL" },
  { node: <SiMongodb />, title: "MongoDB", ariaLabel: "MongoDB" },
  { node: <SiJavascript />, title: "JavaScript", ariaLabel: "JavaScript" },
  { node: <SiReact />, title: "React", ariaLabel: "React" },
  { node: <SiNextdotjs />, title: "Next.js", ariaLabel: "Next.js" },
  { node: <SiCss />, title: "CSS", ariaLabel: "CSS" },
]

export function StackLoop() {
  return (
    <div className="relative overflow-hidden border-y border-line py-7 text-fg-3">
      <LogoLoop
        logos={logos}
        speed={26}
        direction="left"
        logoHeight={22}
        gap={64}
        hoverSpeed={0}
        scaleOnHover
        fadeOut
        fadeOutColor="#101010"
        ariaLabel="Stack técnica"
      />
    </div>
  )
}
