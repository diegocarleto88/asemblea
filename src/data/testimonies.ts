import type { Testimony } from "../types";

/** Textos de exemplo. Substitua pelos testemunhos reais, com permissão de quem conta. */
export const testimonies: Testimony[] = [
  {
    id: "casa",
    author: "Ana",
    title: { pt: "Encontrei uma casa", es: "Encontré una casa", ru: "Я нашла дом", en: "I found a home" },
    body: {
      pt: "Cheguei num domingo sem conhecer ninguém. Alguém guardou um lugar ao lado e, no fim, me chamou pelo nome. Voltei porque fui tratada como parte da casa.",
      es: "Llegué un domingo sin conocer a nadie. Alguien guardó un lugar a mi lado y, al final, me llamó por mi nombre. Volví porque me trataron como parte de la casa.",
      ru: "Я пришла в воскресенье и никого не знала. Кто-то сохранил место рядом и в конце назвал меня по имени. Я вернулась, потому что меня приняли как часть дома.",
      en: "I arrived one Sunday and knew no one. Someone saved the seat beside me and, at the end, called me by name. I came back because I was treated as part of the house.",
    },
  },
  {
    id: "quarta",
    author: "Carlos",
    title: { pt: "A oração de quarta", es: "La oración del miércoles", ru: "Молитва в среду", en: "Wednesday prayer" },
    body: {
      pt: "Passei meses pedindo por um filho doente. A reunião de quarta não resolveu tudo de uma vez, mas eu não orei sozinho. Isso segurou a nossa família.",
      es: "Pasé meses pidiendo por un hijo enfermo. La reunión del miércoles no lo resolvió todo de una vez, pero no oré solo. Eso sostuvo a nuestra familia.",
      ru: "Месяцами я просила за больного сына. Собрание в среду не решило всё сразу, но я молилась не одна. Это удержало нашу семью.",
      en: "For months I prayed for a sick child. The Wednesday meeting did not fix everything at once, but I did not pray alone. That held our family.",
    },
  },
  {
    id: "primeiro",
    author: "Marta",
    title: { pt: "O primeiro canto", es: "El primer canto", ru: "Первая песнь", en: "The first song" },
    body: {
      pt: "Eu só observava o hinário dos outros. Um dia me entregaram o número da canção e cantei baixo. Ninguém me apressou. Hoje ajudo quem chega do mesmo jeito.",
      es: "Yo solo miraba el himnario de los demás. Un día me pasaron el número del cántico y canté bajito. Nadie me apuró. Hoy ayudo a quien llega del mismo modo.",
      ru: "Я только смотрела в чужой песенник. Однажды мне передали номер песни, и я пела тихо. Никто меня не торопил. Теперь я так же помогаю тем, кто приходит.",
      en: "I only watched other people's hymnals. One day they handed me the song number and I sang quietly. No one rushed me. Now I help newcomers the same way.",
    },
  },
];
