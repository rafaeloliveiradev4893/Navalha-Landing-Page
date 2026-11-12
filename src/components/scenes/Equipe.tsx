"use client"

import { useEffect, useRef, type PointerEvent } from "react"
import Image from "next/image"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Shell } from "@/components/ui/Shell"
import { equipe } from "@/data/equipe"
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap"

function BarberCard({
  person,
}: {
  person: (typeof equipe)[number]
}) {
  const tiltRef = useRef<HTMLDivElement>(null)

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const card = tiltRef.current
    if (!card) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (window.matchMedia("(pointer: coarse)").matches) return
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    card.style.transform = `rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`
  }

  const onLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = ""
  }

  return (
    <li className="[perspective:900px]">
      <div
        ref={tiltRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="h-full transition-transform duration-200 ease-out will-change-transform"
      >
        <Card className="h-full rounded-none bg-transparent text-ink shadow-none ring-0">
          {person.image ? (
            <div data-snip className="snip-photo relative aspect-[3/4] bg-ink">
              <Image
                src={person.image}
                alt={person.alt ?? ""}
                fill
                sizes="(max-width: 640px) 100vw, 25vw"
                className="object-cover object-[center_20%]"
              />
            </div>
          ) : (
            <div
              data-snip
              className="snip-photo flex aspect-[3/4] items-end border border-gold/60 bg-charcoal p-5"
            >
              <span className="font-serif text-7xl text-gold">{person.monogram}</span>
            </div>
          )}
          <CardHeader className="px-0 pt-4">
            <CardTitle className="font-serif text-2xl text-ink">{person.name}</CardTitle>
            <CardDescription className="text-[0.68rem] tracking-[0.16em] text-barber uppercase">
              {person.role}
            </CardDescription>
          </CardHeader>
          <CardContent className="px-0">
            <p className="text-sm leading-relaxed text-ink-soft">{person.bio}</p>
          </CardContent>
        </Card>
      </div>
    </li>
  )
}

export function Equipe() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    registerGsap()
    const photos = Array.from(section.querySelectorAll<HTMLElement>("[data-snip]"))
    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 75%",
        end: "top 20%",
        scrub: 0.6,
        onUpdate: (self) => {
          photos.forEach((photo, index) => {
            const start = index * 0.16
            const local = Math.min(1, Math.max(0, (self.progress - start) / 0.34))
            const inset = (1 - local) * 50
            photo.style.clipPath = `inset(${inset}% 0 ${inset}% 0)`
          })
        },
      })
    }, section)

    return () => context.revert()
  }, [])

  return (
    <section ref={sectionRef} id="equipe" className="bg-paper text-ink">
      <Shell className="py-20 md:py-28">
        <SectionHeading
          id="equipe-title"
          index="05"
          eyebrow="Equipe"
          title="Quatro mãos, uma régua."
          lede="Cada cadeira tem dono. Você pode pedir alguém, ou deixar a casa escolher pelo corte."
          tone="light"
        />
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {equipe.map((person) => (
            <BarberCard key={person.id} person={person} />
          ))}
        </ul>
      </Shell>
    </section>
  )
}
