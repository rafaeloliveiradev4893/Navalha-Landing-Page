import { servicos } from "@/data/servicos"
import { formatLongDate, formatPrice } from "@/lib/format"
import { site } from "@/lib/site"

export type BookingValues = {
  nome: string
  telefone: string
  servico: string
  data: string
  mensagem: string
}

export type BookingField = keyof BookingValues
export type BookingErrors = Partial<Record<BookingField, string>>

const fieldOrder: BookingField[] = [
  "nome",
  "telefone",
  "servico",
  "data",
  "mensagem",
]

export function firstInvalidField(errors: BookingErrors) {
  return fieldOrder.find((field) => errors[field])
}

export function validateBooking(
  values: BookingValues,
  now = new Date(),
): BookingErrors {
  const errors: BookingErrors = {}
  const nome = values.nome.trim()
  if (nome.length < 2) {
    errors.nome = "Diga como podemos te chamar."
  } else if (nome.length > 80) {
    errors.nome = "Use no máximo 80 caracteres."
  }

  const digits = values.telefone.replace(/\D/g, "")
  if (digits.length !== 10 && digits.length !== 11) {
    errors.telefone = "Inclua o DDD e o número, com 10 ou 11 dígitos."
  }

  if (!servicos.some((item) => item.id === values.servico)) {
    errors.servico = "Escolha o que você quer na cadeira."
  }

  if (values.data) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(values.data)
    if (!match) {
      errors.data = "Use uma data válida."
    } else {
      const year = Number(match[1])
      const month = Number(match[2])
      const day = Number(match[3])
      const chosen = new Date(year, month - 1, day)
      const real =
        chosen.getFullYear() === year &&
        chosen.getMonth() === month - 1 &&
        chosen.getDate() === day
      if (!real) {
        errors.data = "Use uma data válida."
      } else {
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
        if (chosen < today) {
          errors.data = "Essa data já passou."
        } else if (chosen.getDay() === 0 || chosen.getDay() === 1) {
          errors.data = "Domingo e segunda a casa está fechada."
        }
      }
    }
  }

  if (values.mensagem.trim().length > 400) {
    errors.mensagem = "Encurte para 400 caracteres."
  }

  return errors
}

export function whatsappHref(values: BookingValues) {
  const service = servicos.find((item) => item.id === values.servico)
  const serviceLine = service
    ? `${service.name} (${service.duration}, ${formatPrice(service.price)})`
    : values.servico
  const lines = [
    `Olá, Navalha & Co. Aqui é ${values.nome.trim()}.`,
    `Quero agendar: ${serviceLine}.`,
    values.data
      ? `Data preferida: ${formatLongDate(values.data)}.`
      : "Ainda não tenho data preferida.",
    `Telefone: ${values.telefone.trim()}.`,
    values.mensagem.trim() ? `Observação: ${values.mensagem.trim()}` : "",
  ].filter(Boolean)

  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`
}
