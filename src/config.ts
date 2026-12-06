/**
 * Ajuste estes dados antes de publicar.
 * Links vazios continuam visíveis no app; ao tocar, a pessoa vê que a assembleia ainda não definiu o endereço.
 * O login nunca bloqueia hinário, agenda, Bíblia nem o restante.
 */
export const appConfig = {
  name: "Asemblea de Dios Misionera",
  version: "0.1.0",
  timeZone: "America/Sao_Paulo",
  loginUrl: "",
  offeringUrl: "",
  titherUrl: "",
  pixKey: "41997551150",
  email: "contato@asemblea.org",
  whatsapp: "",
  instagram: "asambleadediosencarnacion",
  mapsUrl: "",
  branches: [
    {
      id: "centro",
      name: "Centro",
      address: {
        pt: "Villarica, 239 — Centro — Quase Rua General Artigas",
        es: "Villarica, 239 — Centro — Casi calle General Artigas",
        ru: "Вильяррика, 239 — Центр — Почти улица Хенераль Артигас",
        en: "Villarica, 239 — Downtown — Near General Artigas Street",
      },
      schedule: {
        pt: `Terça-feira: 19:30
Sexta-feira: 20:00 (oração e comunhão, com lanche após o culto)
Sábado: 19:30 (reunião de jovens)
Domingo: 10:00 (culto dominical)
Domingo: 17:30 (culto dos russos)
Todo 1º domingo do mês: Ceia do Senhor`,
        es: `Martes: 19:30
Viernes: 20:00 (oración y comunión, con merienda después del culto)
Sábado: 19:30 (reunión de jóvenes)
Domingo: 10:00 (culto dominical)
Domingo: 17:30 (culto de los rusos)
Todo primer domingo del mes: Cena del Señor`,
        ru: `Вторник: 19:30
Пятница: 20:00 (молитва и общение, угощение после богослужения)
Суббота: 19:30 (встреча молодёжи)
Воскресенье: 10:00 (воскресное богослужение)
Воскресенье: 17:30 (богослужение для русских)
Каждое первое воскресенье месяца: Вечеря Господня`,
        en: `Tuesday: 19:30
Friday: 20:00 (prayer and fellowship, with a snack after the service)
Saturday: 19:30 (youth meeting)
Sunday: 10:00 (Sunday service)
Sunday: 17:30 (Russian service)
Every first Sunday of the month: the Lord's Supper`,
      },
      phoneDisplay: "+595 976 652458",
      phoneTel: "+595976652458",
      latitude: -27.330583333,
      longitude: -55.869277778,
      photo: "/unidades/centro.jpeg",
    },
    {
      id: "san-isidro",
      name: "San Isidro",
      schedule: {
        pt: `Quinta-feira: 19:30 (culto de libertação)
Domingo: 19:00 (culto dominical)
Todo 1º domingo do mês: Ceia do Senhor`,
        es: `Jueves: 19:30 (culto de liberación)
Domingo: 19:00 (culto dominical)
Todo primer domingo del mes: Cena del Señor`,
        ru: `Четверг: 19:30 (богослужение освобождения)
Воскресенье: 19:00 (воскресное богослужение)
Каждое первое воскресенье месяца: Вечеря Господня`,
        en: `Thursday: 19:30 (deliverance service)
Sunday: 19:00 (Sunday service)
Every first Sunday of the month: the Lord's Supper`,
      },
      latitude: -27.376361111,
      longitude: -55.835944444,
      photo: "/unidades/san-isidro.jpeg",
    },
    {
      id: "cambyreta",
      name: "Cambyreta",
      address: {
        pt: "Rua Emiliano R. Fernández",
        es: "Calle Emiliano R. Fernández",
        ru: "Улица Эмилиано Р. Фернандес",
        en: "Emiliano R. Fernández Street",
      },
      schedule: {
        pt: `Quarta-feira: 19:00 (culto de libertação)
Sábado: 19:30 (culto dos jovens)
Domingo: 19:00 (culto dominical)
Todo 1º domingo do mês: Ceia do Senhor`,
        es: `Miércoles: 19:00 (culto de liberación)
Sábado: 19:30 (culto de jóvenes)
Domingo: 19:00 (culto dominical)
Todo primer domingo del mes: Cena del Señor`,
        ru: `Среда: 19:00 (богослужение освобождения)
Суббота: 19:30 (молодёжное богослужение)
Воскресенье: 19:00 (воскресное богослужение)
Каждое первое воскресенье месяца: Вечеря Господня`,
        en: `Wednesday: 19:00 (deliverance service)
Saturday: 19:30 (youth service)
Sunday: 19:00 (Sunday service)
Every first Sunday of the month: the Lord's Supper`,
      },
      latitude: -27.353194444,
      longitude: -55.825416667,
      photo: "/unidades/cambyreta.jpeg",
    },
  ],
} as const;
