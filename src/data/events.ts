import type { AssemblyEvent } from "../types";

/** Troque por datas, lugares e nomes reais da assembleia. */
export const events: AssemblyEvent[] = [
  {
    id: "culto-outubro",
    start: "2026-11-01T10:00:00-03:00",
    end: "2026-11-01T12:00:00-03:00",
    kind: "culto",
    title: { pt: "Culto de adoração", es: "Culto de adoración", ru: "Богослужение поклонения", en: "Worship service" },
    place: { pt: "Templo", es: "Templo", ru: "Храм", en: "Temple" },
    description: {
      pt: "Celebração de domingo com santa ceia.",
      es: "Celebración del domingo con santa cena.",
      ru: "Воскресное богослужение с Вечерей.",
      en: "Sunday celebration with communion.",
    },
  },
  {
    id: "oracao-quarta",
    start: "2026-11-04T19:30:00-03:00",
    end: "2026-11-04T21:00:00-03:00",
    kind: "oracao",
    title: { pt: "Reunião de oração", es: "Reunión de oración", ru: "Молитвенное собрание", en: "Prayer meeting" },
    place: { pt: "Templo", es: "Templo", ru: "Храм", en: "Temple" },
    description: {
      pt: "Um tempo para interceder pela casa e pela cidade.",
      es: "Un tiempo para interceder por la casa y por la ciudad.",
      ru: "Время ходатайства за дом и за город.",
      en: "A time to intercede for the house and the city.",
    },
  },
  {
    id: "culto-08",
    start: "2026-11-08T10:00:00-03:00",
    end: "2026-11-08T12:00:00-03:00",
    kind: "culto",
    title: { pt: "Mañana Misionera", es: "Mañana Misionera", ru: "Mañana Misionera", en: "Mañana Misionera" },
    place: { pt: "Templo", es: "Templo", ru: "Храм", en: "Temple" },
    description: {
      pt: "Comidas típicas de cada país da comunidade.",
      es: "Comidas típicas de cada país de la comunidad.",
      ru: "Традиционные блюда каждой страны общины.",
      en: "Typical dishes from each country in the community.",
    },
  },
  {
    id: "jovens",
    start: "2026-11-07T19:00:00-03:00",
    end: "2026-11-07T21:30:00-03:00",
    kind: "jovens",
    title: { pt: "Encontro de jovens", es: "Encuentro de jóvenes", ru: "Встреча молодёжи", en: "Youth meeting" },
    place: { pt: "Salão", es: "Salón", ru: "Зал", en: "Hall" },
    description: {
      pt: "Uma noite de louvor, conversa e lanche.",
      es: "Una noche de alabanza, conversación y comida.",
      ru: "Вечер хвалы, разговора и угощения.",
      en: "An evening of praise, conversation, and food.",
    },
  },
];
