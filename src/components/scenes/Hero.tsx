import Image from "next/image"
import { buttonVariants } from "@/components/ui/button"
import { Shell } from "@/components/ui/Shell"
import { site } from "@/lib/site"
import { cn } from "cn"

export function Hero() {
  return (
    <section className="relative bg-charcoal text-paper" aria-labelledby="hero-title">
      <Shell className="grid items-end gap-12 pt-28 pb-16 md:pt-36 lg:grid-cols-12 lg:gap-10 lg:pb-20">
        <div className="lg:col-span-7">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-gold">
            Barbearia · Vila Madalena · Desde {site.founded}
          </p>
          <h1
            id="hero-title"
            className="mt-5 font-serif text-[clamp(3.5rem,11vw,7.6rem)] leading-[0.84] tracking-[-0.035em]"
          >
            Navalha
            <span className="mt-1 block italic text-gold">& Co.</span>
          </h1>
          <p className="mt-6 max-w-md font-serif text-2xl leading-snug text-balance text-gold-soft italic md:text-3xl">
            {site.tagline}
          </p>
          <p className="mt-6 max-w-md text-base leading-relaxed text-paper/78">
            Uma casa de corte onde a navalha ainda é ferramenta, não enfeite.
            Tempo de cadeira, toalha quente e conversa baixa.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#agenda" className={cn(buttonVariants({ size: "cta" }))}>
              Agendar horário
            </a>
            <a href="#servicos" className={cn(buttonVariants({ size: "cta", variant: "line" }))}>
              Ver o cardápio
            </a>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-gold/25 pt-6 sm:grid-cols-3">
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

        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] bg-ink">
            <Image
              src="/images/interior.jpg"
              alt="Salão da Navalha & Co. com cadeira de couro, espelho de moldura dourada e poste de barbearia junto à janela."
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-[center_45%]"
            />
            <div className="pointer-events-none absolute inset-3 border border-gold/55" />
          </div>
        </div>
      </Shell>
    </section>
  )
}
