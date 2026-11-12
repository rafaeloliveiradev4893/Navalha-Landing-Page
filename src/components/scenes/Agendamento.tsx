import { BookingForm } from "@/components/scenes/BookingForm"
import { RazorFrame } from "@/components/scenes/RazorFrame"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Shell } from "@/components/ui/Shell"
import { site } from "@/lib/site"

export function Agendamento() {
  return (
    <section id="agenda" className="bg-charcoal text-paper" aria-labelledby="agenda-title">
      <Shell className="grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="agenda-title"
            index="07"
            eyebrow="Agendamento"
            title="Sua cadeira, no silêncio entre um corte e outro."
            lede="Diga o serviço e um telefone. A casa confirma pelo WhatsApp, no horário em que o salão está aberto."
            tone="dark"
          />
          <ul className="mt-8 space-y-3 text-sm text-paper/75">
            {site.hours.map((slot) => (
              <li key={slot.days} className="flex justify-between gap-6 border-b border-gold/20 pb-3">
                <span>{slot.days}</span>
                <span className="text-paper">{slot.hours}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <RazorFrame>
            <BookingForm />
          </RazorFrame>
        </div>
      </Shell>
    </section>
  )
}
