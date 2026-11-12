"use client"

import { useState, type FormEvent } from "react"
import { Button, buttonVariants } from "@/components/ui/button"
import { fieldClassName, fieldDescribedBy, Field } from "@/components/ui/Field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { servicos } from "@/data/servicos"
import {
  firstInvalidField,
  validateBooking,
  whatsappHref,
  type BookingValues,
} from "@/lib/booking"
import { cn } from "cn"

const emptyValues: BookingValues = {
  nome: "",
  telefone: "",
  servico: "",
  data: "",
  mensagem: "",
}

const chevron =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5 6 6.5 11 1.5' fill='none' stroke='%23B8914A' stroke-width='1.4'/%3E%3C/svg%3E\")"

export function BookingForm() {
  const [values, setValues] = useState<BookingValues>(emptyValues)
  const [errors, setErrors] = useState<Partial<Record<keyof BookingValues, string>>>({})
  const [sent, setSent] = useState(false)

  function update(field: keyof BookingValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = validateBooking(values)
    setErrors(next)
    const invalid = firstInvalidField(next)
    if (invalid) {
      setSent(false)
      const field = event.currentTarget.elements.namedItem(invalid)
      if (field instanceof HTMLElement) field.focus()
      return
    }
    setSent(true)
  }

  if (sent) {
    const firstName = values.nome.trim().split(/\s+/)[0]
    return (
      <div role="status" className="border border-gold/50 p-6 md:p-8">
        <p className="font-serif text-4xl leading-none text-paper">
          Pedido anotado, {firstName}.
        </p>
        <p className="mt-4 max-w-md leading-relaxed text-paper/75">
          Nada saiu desta página ainda. Abra o WhatsApp para a casa confirmar o
          horário. O número é fictício, de um projeto de portfólio.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref(values)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "cta" }))}
          >
            Abrir WhatsApp
          </a>
          <Button
            type="button"
            variant="line"
            size="cta"
            onClick={() => setSent(false)}
          >
            Corrigir pedido
          </Button>
        </div>
      </div>
    )
  }

  const hasErrors = Object.values(errors).some(Boolean)

  return (
    <form noValidate onSubmit={onSubmit} className="border border-gold/50 p-6 md:p-8">
      <p className="text-[0.68rem] uppercase tracking-[0.18em] text-gold">
        Pedido de horário
      </p>
      <p className="mt-3 text-sm leading-relaxed text-paper/70">
        Campos com asterisco são obrigatórios. A casa responde pelo WhatsApp e
        está fechada domingo e segunda.
      </p>
      {hasErrors ? (
        <p role="alert" className="mt-4 text-sm text-barber-soft">
          Revise os campos marcados antes de seguir.
        </p>
      ) : null}
      <div className="mt-6 grid gap-5">
        <Field id="nome" label="Nome *" error={errors.nome}>
          <Input
            id="nome"
            name="nome"
            autoComplete="name"
            value={values.nome}
            placeholder="Como te chamamos na cadeira"
            aria-invalid={Boolean(errors.nome)}
            aria-describedby={fieldDescribedBy("nome", errors.nome)}
            className={fieldClassName()}
            onChange={(event) => update("nome", event.target.value)}
          />
        </Field>
        <Field id="telefone" label="Telefone *" error={errors.telefone}>
          <Input
            id="telefone"
            name="telefone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.telefone}
            placeholder="(11) 90000-0000"
            aria-invalid={Boolean(errors.telefone)}
            aria-describedby={fieldDescribedBy("telefone", errors.telefone)}
            className={fieldClassName()}
            onChange={(event) => update("telefone", event.target.value)}
          />
        </Field>
        <Field id="servico" label="Serviço *" error={errors.servico}>
          <select
            id="servico"
            name="servico"
            value={values.servico}
            aria-invalid={Boolean(errors.servico)}
            aria-describedby={fieldDescribedBy("servico", errors.servico)}
            className={fieldClassName(
              "appearance-none bg-[length:12px] bg-[position:right_1rem_center] bg-no-repeat pr-10",
            )}
            style={{ backgroundImage: chevron }}
            onChange={(event) => update("servico", event.target.value)}
          >
            <option value="">Escolha um serviço</option>
            {servicos.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name} — {service.duration}
              </option>
            ))}
          </select>
        </Field>
        <Field id="data" label="Data preferida" error={errors.data}>
          <Input
            id="data"
            name="data"
            type="date"
            value={values.data}
            aria-invalid={Boolean(errors.data)}
            aria-describedby={fieldDescribedBy("data", errors.data)}
            className={fieldClassName()}
            onChange={(event) => update("data", event.target.value)}
          />
        </Field>
        <Field id="mensagem" label="Observação" error={errors.mensagem}>
          <Textarea
            id="mensagem"
            name="mensagem"
            value={values.mensagem}
            maxLength={400}
            placeholder="Primeira vez, referência de corte, o que quiser adiantar."
            aria-invalid={Boolean(errors.mensagem)}
            aria-describedby={fieldDescribedBy("mensagem", errors.mensagem)}
            className={fieldClassName("min-h-28 py-3")}
            onChange={(event) => update("mensagem", event.target.value)}
          />
          <p className="text-right text-xs text-paper/55 tabular-nums">
            {values.mensagem.length}/400
          </p>
        </Field>
      </div>
      <Button
        type="submit"
        size="cta"
        className="mt-6 w-full transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-px sm:w-auto"
      >
        Preparar WhatsApp
      </Button>
    </form>
  )
}
