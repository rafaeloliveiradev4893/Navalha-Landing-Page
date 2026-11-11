"use client"

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import { buttonVariants } from "@/components/ui/button"
import { MagneticLink } from "@/components/ui/MagneticLink"
import { PoleMark } from "@/components/ui/PoleMark"
import { Shell } from "@/components/ui/Shell"
import { heroMotion } from "@/components/three/hero-motion"
import { subscribeReveal } from "@/lib/loader"
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap"
import { motion } from "@/lib/constants"
import { site } from "@/lib/site"
import { cn } from "cn"

const HeroStage = dynamic(() => import("@/components/three/HeroStage"), {
  ssr: false,
})

function subscribeWebgl(onChange: () => void) {
  const desktop = window.matchMedia("(min-width: 768px)")
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
  desktop.addEventListener("change", onChange)
  reduced.addEventListener("change", onChange)
  return () => {
    desktop.removeEventListener("change", onChange)
    reduced.removeEventListener("change", onChange)
  }
}

function readWebglHero() {
  return (
    window.matchMedia("(min-width: 768px)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

function useWebglHero() {
  return useSyncExternalStore(subscribeWebgl, readWebglHero, () => false)
}

function StageFallback() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-end p-6">
      <PoleMark className="h-28 w-10" />
    </div>
  )
}

function HeroStageSlot({ active }: { active: boolean }) {
  const webgl = useWebglHero()
  if (!webgl) return <StageFallback />
  return (
    <div className="pointer-events-none absolute inset-0">
      <HeroStage active={active} />
    </div>
  )
}

function Line({
  children,
  className,
  innerClassName,
}: {
  children: ReactNode
  className?: string
  innerClassName?: string
}) {
  return (
    <span className={cn("block overflow-hidden py-[0.06em]", className)}>
      <span className={cn("hero-line-inner block", innerClassName)}>{children}</span>
    </span>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [stageActive, setStageActive] = useState(true)
  const webgl = useWebglHero()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setStageActive(entry?.isIntersecting ?? false)
      },
      { rootMargin: "120px" },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const copy = copyRef.current
    const stage = stageRef.current
    if (!section || !copy || !stage) return

    registerGsap()
    let ctx: gsap.Context | null = null

    const unsubscribe = subscribeReveal(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduced) return
      ctx?.revert()
      ctx = gsap.context(() => {
        const lines = copy.querySelectorAll<HTMLElement>(".hero-line-inner")
        const fades = copy.querySelectorAll<HTMLElement>(".hero-fade")
        gsap.set(lines, { yPercent: 110 })
        gsap.to(lines, {
          yPercent: 0,
          duration: motion.hero.lineDuration,
          stagger: motion.hero.lineStagger,
          ease: motion.hero.lineEase,
        })
        gsap.from(fades, {
          autoAlpha: 0,
          y: 18,
          duration: 0.8,
          stagger: 0.08,
          delay: 0.42,
          ease: motion.hero.lineEase,
        })
        gsap.to(copy, {
          y: -42,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: motion.hero.scrub,
          },
        })
        gsap.to(stage, {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: motion.hero.scrub,
          },
        })
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: motion.hero.scrub,
          onUpdate: (self) => {
            heroMotion.scroll = self.progress
          },
        })
      }, section)
    })

    return () => {
      unsubscribe()
      ctx?.revert()
      heroMotion.scroll = 0
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-charcoal text-paper"
      aria-labelledby="hero-title"
    >
      <Shell className="grid items-end gap-12 pt-28 pb-16 md:pt-36 lg:grid-cols-12 lg:gap-10 lg:pb-20">
        <div ref={copyRef} className="lg:col-span-7">
          <p className="hero-fade text-[0.68rem] font-medium uppercase tracking-[0.22em] text-gold">
            Barbearia · Vila Madalena · Desde {site.founded}
          </p>
          <h1
            id="hero-title"
            className="mt-5 font-serif text-[clamp(3.5rem,11vw,7.6rem)] leading-[0.9] tracking-[-0.035em]"
          >
            <Line>Navalha</Line>
            <Line className="mt-1" innerClassName="italic text-gold">
              & Co.
            </Line>
          </h1>
          <p className="mt-6 max-w-md font-serif text-2xl leading-snug text-balance italic text-gold-soft md:text-3xl">
            <Line>{site.tagline}</Line>
          </p>
          <p className="hero-fade mt-6 max-w-md text-base leading-relaxed text-paper/78">
            Uma casa de corte onde a navalha ainda é ferramenta, não enfeite.
            Tempo de cadeira, toalha quente e conversa baixa.
          </p>
          <div className="hero-fade mt-8 flex flex-col gap-3 sm:flex-row">
            <MagneticLink href="#agenda" className={buttonVariants({ size: "cta" })}>
              Agendar horário
            </MagneticLink>
            <a
              href="#servicos"
              className={cn(buttonVariants({ size: "cta", variant: "line" }))}
            >
              Ver o cardápio
            </a>
          </div>
          <dl className="hero-fade mt-12 grid grid-cols-2 gap-6 border-t border-gold/25 pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-gold">
                Endereço
              </dt>
              <dd className="mt-2 text-sm text-paper/80">{site.address.street}</dd>
            </div>
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-gold">
                Cadeira
              </dt>
              <dd className="mt-2 text-sm text-paper/80">Ter–sáb, com hora</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-gold">
                Casa
              </dt>
              <dd className="mt-2 text-sm text-paper/80">Quatro cadeiras, uma régua</dd>
            </div>
          </dl>
        </div>

        <div ref={stageRef} className="relative lg:col-span-5">
          <div
            className="relative aspect-[4/5] bg-ink"
            onPointerMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect()
              heroMotion.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
              heroMotion.pointer.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1)
            }}
            onPointerLeave={() => {
              heroMotion.pointer.x = 0
              heroMotion.pointer.y = 0
            }}
          >
            <Image
              src="/images/interior.jpg"
              alt="Salão da Navalha & Co. com cadeira de couro, espelho de moldura dourada e poste de barbearia junto à janela."
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-[center_45%]"
            />
            <div className="pointer-events-none absolute inset-3 border border-gold/55" />
            <HeroStageSlot active={stageActive && webgl} />
          </div>
        </div>
      </Shell>
    </section>
  )
}
