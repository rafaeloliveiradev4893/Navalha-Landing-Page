"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Shell } from "@/components/ui/Shell"
import { galeria } from "@/data/galeria"
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap"
import { motion } from "@/lib/constants"

function Slides({ interactive }: { interactive?: boolean }) {
  return (
    <>
      {galeria.map((photo) => (
        <figure
          key={photo.src}
          data-slide
          className="w-[78vw] shrink-0 sm:w-[58vw] lg:w-[42vw]"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-ink">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 640px) 78vw, 42vw"
              className="object-cover"
            />
            {interactive ? (
              <div data-towel className="towel absolute inset-0 bg-paper" />
            ) : null}
            <div className="pointer-events-none absolute inset-3 border border-gold/40" />
          </div>
          <figcaption className="mt-4">
            <span className="block font-serif text-2xl text-paper">{photo.caption}</span>
            <span className="mt-1 block text-[0.68rem] tracking-[0.16em] text-gold uppercase">
              {photo.detail}
            </span>
          </figcaption>
        </figure>
      ))}
    </>
  )
}

export function Galeria() {
  const zoneRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const zone = zoneRef.current
    const track = trackRef.current
    if (!zone || !track) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    registerGsap()

    const measure = () => {
      const travel = Math.max(0, track.scrollWidth - window.innerWidth)
      zone.style.height = `${window.innerHeight + travel}px`
      return travel
    }

    let travel = measure()
    const apply = (progress: number) => {
      travel = Math.max(0, track.scrollWidth - window.innerWidth)
      track.style.transform = `translate3d(${-progress * travel}px, 0, 0)`
      const slides = track.querySelectorAll<HTMLElement>("[data-slide]")
      slides.forEach((slide) => {
        const towel = slide.querySelector<HTMLElement>("[data-towel]")
        if (!towel) return
        const slideLeft = slide.offsetLeft - progress * travel
        const reveal = 1 - Math.min(1, Math.max(0, slideLeft / window.innerWidth))
        towel.style.clipPath = `inset(${reveal * 100}% 0 0 0)`
      })
    }

    apply(0)
    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: zone,
        start: "top top",
        end: "bottom bottom",
        scrub: motion.scrub.gallery,
        invalidateOnRefresh: true,
        onRefresh: () => {
          travel = measure()
        },
        onUpdate: (self) => apply(self.progress),
      })
    }, zone)

    const onResize = () => {
      measure()
      ScrollTrigger.refresh()
    }
    window.addEventListener("resize", onResize)
    track.querySelectorAll("img").forEach((img) => {
      if (!img.complete) img.addEventListener("load", onResize, { once: true })
    })

    return () => {
      window.removeEventListener("resize", onResize)
      context.revert()
    }
  }, [])

  return (
    <section id="galeria" className="bg-charcoal text-paper">
      <div className="gallery-static">
        <Shell className="pt-20 md:pt-28">
          <SectionHeading
            id="galeria-title"
            index="04"
            eyebrow="Galeria"
            title="O que a toalha cobre, a luz mostra."
            lede="Arraste para o lado. A rolagem vertical da página continua."
            tone="dark"
          />
        </Shell>
        <div
          tabIndex={0}
          aria-label="Galeria de fotos. Arraste na horizontal ou use as setas do teclado."
          className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain overscroll-y-auto px-5 pb-20 touch-[pan-x_pan-y] focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-gold md:px-10 md:pb-28"
        >
          <Slides />
        </div>
      </div>

      <div ref={zoneRef} className="gallery-pin relative h-[220vh]">
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
          <Shell className="pb-6">
            <p className="text-[0.68rem] font-medium tracking-[0.22em] text-gold uppercase">
              04 — Galeria
            </p>
            <h2 className="mt-3 max-w-xl font-serif text-4xl leading-none text-paper md:text-6xl">
              O que a toalha cobre, a luz mostra.
            </h2>
          </Shell>
          <div
            ref={trackRef}
            className="flex gap-4 px-5 md:gap-6 md:px-10"
          >
            <Slides interactive />
          </div>
        </div>
      </div>
    </section>
  )
}
