"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { Project } from "@/lib/data"

const CARD_WIDTH = 280
const CARD_HEIGHT = 180
const CURSOR_OFFSET = 20

interface ProjectShowcaseProps {
  projects: Project[]
}

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [smoothPosition, setSmoothPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number | null>(null)

  useEffect(() => {
    // Only run the smoothing loop while the preview is showing
    if (!isVisible) return

    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor
    }

    const animate = () => {
      setSmoothPosition((prev) => ({
        x: lerp(prev.x, mousePosition.x, 0.15),
        y: lerp(prev.y, mousePosition.y, 0.15),
      }))
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [mousePosition, isVisible])

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      setMousePosition({
        // keep the preview card inside the section's right edge
        x: Math.min(e.clientX - rect.left, rect.width - CARD_WIDTH - CURSOR_OFFSET),
        y: e.clientY - rect.top,
      })
    }
  }

  const handleMouseEnter = (index: number) => {
    // start from the cursor so the card doesn't fly in from the corner
    if (!isVisible) setSmoothPosition(mousePosition)
    setHoveredIndex(index)
    setIsVisible(true)
  }

  const handleMouseLeave = () => {
    setHoveredIndex(null)
    setIsVisible(false)
  }

  return (
    <div ref={containerRef} onMouseMove={handleMouseMove} className="relative w-full">
      {/* Floating preview that follows the cursor (decorative, hidden on touch) */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-50 hidden overflow-hidden rounded-xl shadow-2xl md:block"
        style={{
          transform: `translate3d(${smoothPosition.x + CURSOR_OFFSET}px, ${smoothPosition.y - CARD_HEIGHT / 2}px, 0)`,
          opacity: isVisible ? 1 : 0,
          scale: isVisible ? 1 : 0.8,
          transition: "opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), scale 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div
          className="relative rounded-xl overflow-hidden bg-secondary"
          style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
        >
          {projects.map((project, index) => (
            <Image
              key={project.title}
              src={project.image}
              alt=""
              fill
              sizes={`${CARD_WIDTH}px`}
              loading="eager"
              className="object-cover transition-all duration-500 ease-out"
              style={{
                opacity: hoveredIndex === index ? 1 : 0,
                scale: hoveredIndex === index ? 1 : 1.1,
                filter: hoveredIndex === index ? "none" : "blur(10px)",
              }}
            />
          ))}
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
        </div>
      </div>

      <ul>
        {projects.map((project, index) => (
          <li key={project.title} data-reveal>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
              onFocus={() => handleMouseEnter(index)}
              onBlur={handleMouseLeave}
            >
              <div className="relative border-t border-border py-8 transition-all duration-300 ease-out md:py-10">
                {/* Background highlight on hover */}
                <div
                  className={`
                    absolute inset-0 -mx-4 px-4 bg-secondary/50 rounded-lg
                    transition-all duration-300 ease-out
                    ${hoveredIndex === index ? "opacity-100 scale-100" : "opacity-0 scale-95"}
                  `}
                />

                <div className="relative grid gap-4 md:grid-cols-12 md:gap-8">
                  {/* Year */}
                  <span
                    className={`
                      font-mono text-xs tabular-nums text-muted-foreground md:col-span-3 md:pt-3
                      transition-all duration-300 ease-out
                      ${hoveredIndex === index ? "text-foreground/60" : ""}
                    `}
                  >
                    {project.year}
                  </span>

                  <div className="md:col-span-6">
                    {/* Title with animated underline */}
                    <div className="inline-flex items-center gap-3">
                      <h3 className="text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
                        <span className="relative">
                          {project.title}
                          <span
                            className={`
                              absolute left-0 -bottom-1 h-0.5 bg-foreground
                              transition-all duration-300 ease-out
                              ${hoveredIndex === index ? "w-full" : "w-0"}
                            `}
                          />
                        </span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </h3>

                      {/* Arrow that slides in */}
                      <ArrowUpRight
                        aria-hidden
                        className={`
                          h-6 w-6 text-muted-foreground md:h-8 md:w-8
                          transition-all duration-300 ease-out
                          ${
                            hoveredIndex === index
                              ? "opacity-100 translate-x-0 translate-y-0"
                              : "opacity-0 -translate-x-2 translate-y-2"
                          }
                        `}
                      />
                    </div>

                    <p
                      className={`
                        mt-3 max-w-xl text-sm leading-relaxed md:text-base
                        transition-all duration-300 ease-out
                        ${hoveredIndex === index ? "text-foreground/70" : "text-muted-foreground"}
                      `}
                    >
                      {project.description}
                    </p>
                  </div>

                  {/* Stack */}
                  <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.15em] text-muted-foreground md:col-span-3 md:text-right md:pt-3">
                    {project.stack.join(" · ")}
                  </p>
                </div>
              </div>
            </a>
          </li>
        ))}
      </ul>

      {/* Bottom border for last item */}
      <div className="border-t border-border" />
    </div>
  )
}
