import type { Localized } from "../types";

export type GalleryAlbum = {
  id: string;
  folder: string;
  title: Localized;
};

export const albums: GalleryAlbum[] = [
  {
    id: "posse-pastores",
    folder: "posse_pastores",
    title: {
      pt: "Posse dos pastores",
      es: "Toma de posesión de los pastores",
      ru: "Поставление пасторов",
      en: "Installation of the pastors",
    },
  },
  {
    id: "palestra-mulheres",
    folder: "palestra_mulheres",
    title: {
      pt: "Palestra para mulheres",
      es: "Charla para mujeres",
      ru: "Беседа для женщин",
      en: "Talk for women",
    },
  },
  {
    id: "batismo-aguas",
    folder: "batismo_aguas",
    title: {
      pt: "Batismo nas águas",
      es: "Bautismo en las aguas",
      ru: "Водное крещение",
      en: "Baptism in water",
    },
  },
  {
    id: "criancas-chaipe",
    folder: "criancas_chaipe",
    title: {
      pt: "Trabalho com crianças no Chaipe",
      es: "Trabajo con niños en Chaipe",
      ru: "Работа с детьми в Чайпе",
      en: "Children's work in Chaipe",
    },
  },
  {
    id: "criancas-sede",
    folder: "criancas_sede",
    title: {
      pt: "Trabalho com crianças na sede",
      es: "Trabajo con niños en la sede",
      ru: "Работа с детьми в здании собрания",
      en: "Children's work at the church",
    },
  },
  {
    id: "culto-domingo",
    folder: "culto_domingo",
    title: {
      pt: "Culto de domingo",
      es: "Culto del domingo",
      ru: "Воскресное богослужение",
      en: "Sunday service",
    },
  },
  {
    id: "culto-chaipe",
    folder: "cultos_chaipe",
    title: {
      pt: "Culto no Chaipe",
      es: "Culto en Chaipe",
      ru: "Богослужение в Чайпе",
      en: "Service in Chaipe",
    },
  },
  {
    id: "culto-indios",
    folder: "culto_indios",
    title: {
      pt: "Culto para os índios",
      es: "Culto para los indígenas",
      ru: "Богослужение для индейцев",
      en: "Service for the indigenous people",
    },
  },
  {
    id: "culto-oracao",
    folder: "culto_oracao",
    title: {
      pt: "Culto de oração",
      es: "Culto de oración",
      ru: "Молитвенное богослужение",
      en: "Prayer service",
    },
  },
  {
    id: "escola-dominical",
    folder: "escola_dominical",
    title: {
      pt: "Escolinha dominical",
      es: "Escuelita dominical",
      ru: "Воскресная школа",
      en: "Sunday school",
    },
  },
  {
    id: "reuniao-jovens",
    folder: "reuniao_jovens",
    title: {
      pt: "Reunião de jovens",
      es: "Reunión de jóvenes",
      ru: "Встреча молодёжи",
      en: "Youth meeting",
    },
  },
  {
    id: "culto-russos",
    folder: "culto_russos",
    title: {
      pt: "Culto dos russos",
      es: "Culto de los rusos",
      ru: "Богослужение для русских",
      en: "Russian service",
    },
  },
];
