import { PoleMark } from "@/components/ui/PoleMark"
import { Shell } from "@/components/ui/Shell"
import { site } from "@/lib/site"

export function Footer() {
  return (
    <footer className="border-t border-gold/30 bg-charcoal text-paper">
      <Shell className="grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <PoleMark className="h-20 w-8" />
          <p className="mt-6 font-serif text-3xl">
            Navalha <span className="italic text-gold">& Co.</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-paper/70">
            {site.tagline}
          </p>
        </div>
        <div className="md:col-span-4">
          <h2 className="text-[0.68rem] uppercase tracking-[0.18em] text-gold">
            Horários
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {site.hours.map((slot) => (
              <li key={slot.days} className="flex justify-between gap-4">
                <span className="text-paper/70">{slot.days}</span>
                <span>{slot.hours}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <h2 className="text-[0.68rem] uppercase tracking-[0.18em] text-gold">
            Casa
          </h2>
          <address className="mt-4 text-sm leading-relaxed not-italic">
            <a
              href={site.mapsHref}
              className="hover:text-gold"
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.address.street}
              <br />
              {site.address.neighborhood}
              <br />
              {site.address.city} — {site.address.region}
              <br />
              {site.address.postalCode}
            </a>
          </address>
          <ul className="mt-5 space-y-2 text-sm">
            <li>
              <a href={`tel:${site.phoneE164}`} className="hover:text-gold">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-gold">
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.instagram}
                className="hover:text-gold"
                target="_blank"
                rel="noopener noreferrer"
              >
                {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </Shell>
      <div className="border-t border-gold/20">
        <Shell className="flex flex-col gap-3 py-6 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Navalha & Co. Projeto fictício de portfólio. A casa, a equipe
            e o telefone não existem.
          </p>
          <a href="#conteudo" className="uppercase tracking-[0.16em] hover:text-gold">
            Voltar ao topo
          </a>
        </Shell>
      </div>
    </footer>
  )
}
