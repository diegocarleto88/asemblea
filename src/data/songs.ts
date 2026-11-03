import type { Song } from "../types";

/** Exemplos originais. Troque pelo hinário licenciado da assembleia antes de publicar. */
export const songs: Song[] = [
  {
    id: "manha",
    number: 1,
    theme: "adoracao",
    title: { pt: "Senhor da manhã", es: "Señor de la mañana", ru: "Господь утра", en: "Lord of the morning" },
    lyrics: {
      pt: `Senhor da manhã, acendemos a casa
com um canto simples e o coração aberto.

Tu conheces o passo e o peso do dia.
Fica conosco até a noite chegar.

Santo, santo, a terra responde.
Santo, santo, a assembleia te louva.`,
      es: `Señor de la mañana, encendemos la casa
con un canto sencillo y el corazón abierto.

Tú conoces el paso y el peso del día.
Quédate con nosotros hasta que llegue la noche.

Santo, santo, la tierra responde.
Santo, santo, la asamblea te alaba.`,
      ru: `Господь утра, мы зажигаем дом
простой песней и открытым сердцем.

Ты знаешь шаг и тяжесть этого дня.
Побудь с нами, пока не придёт ночь.

Свят, свят, земля отвечает.
Свят, свят, собрание Тебя славит.`,
      en: `Lord of the morning, we light the house
with a simple song and an open heart.

You know the pace and the weight of the day.
Stay with us until the night arrives.

Holy, holy, the earth answers.
Holy, holy, the assembly praises you.`,
    },
  },
  {
    id: "abrigo",
    number: 2,
    theme: "adoracao",
    title: { pt: "O teu nome é abrigo", es: "Tu nombre es refugio", ru: "Твоё имя — кров", en: "Your name is shelter" },
    lyrics: {
      pt: `Quando o vento sobe e a casa estremece,
o teu nome é abrigo, o teu nome é paz.

Não pedimos um caminho sem sombra.
Pedimos a luz que caminha ao lado.

O teu nome é abrigo, o teu nome é paz.`,
      es: `Cuando el viento sube y la casa tiembla,
tu nombre es refugio, tu nombre es paz.

No pedimos un camino sin sombra.
Pedimos la luz que camina al lado.

Tu nombre es refugio, tu nombre es paz.`,
      ru: `Когда поднимается ветер и дом дрожит,
Твоё имя — кров, Твоё имя — мир.

Мы не просим пути без тени.
Мы просим свет, который идёт рядом.

Твоё имя — кров, Твоё имя — мир.`,
      en: `When the wind rises and the house shakes,
your name is shelter, your name is peace.

We do not ask for a path without shadow.
We ask for the light that walks beside us.

Your name is shelter, your name is peace.`,
    },
  },
  {
    id: "mesa",
    number: 3,
    theme: "comunhao",
    title: { pt: "Mesa de irmãos", es: "Mesa de hermanos", ru: "Стол братьев", en: "A table for brothers and sisters" },
    lyrics: {
      pt: `Há pão partido e um lugar sem nome,
há um copo que passa de mão em mão.

Aqui ninguém precisa fingir força.
Aqui o forte senta com o cansado.

Somos mesa, somos casa,
somos povo de um só Senhor.`,
      es: `Hay pan partido y un lugar sin nombre,
hay una copa que pasa de mano en mano.

Aquí nadie necesita fingir fuerza.
Aquí el fuerte se sienta con el cansado.

Somos mesa, somos casa,
somos pueblo de un solo Señor.`,
      ru: `Есть преломлённый хлеб и место без имени,
есть чаша, что переходит из рук в руки.

Здесь никому не нужно притворяться сильным.
Здесь сильный садится рядом с усталым.

Мы — стол, мы — дом,
мы — народ одного Господа.`,
      en: `There is broken bread and a place with no name,
there is a cup that passes from hand to hand.

Here no one has to pretend to be strong.
Here the strong sit down with the weary.

We are a table, we are a house,
we are the people of one Lord.`,
    },
  },
  {
    id: "corpo",
    number: 4,
    theme: "comunhao",
    title: { pt: "Um só corpo", es: "Un solo cuerpo", ru: "Одно тело", en: "One body" },
    lyrics: {
      pt: `Se um chora, a casa inteira se inclina.
Se um canta, a casa inteira se levanta.

Não há parte sobrando, não há parte menor.
O amor amarra o que o medo separa.

Um só corpo, um só Espírito,
uma só esperança nos chama.`,
      es: `Si uno llora, la casa entera se inclina.
Si uno canta, la casa entera se levanta.

No hay parte de sobra, no hay parte menor.
El amor ata lo que el miedo separa.

Un solo cuerpo, un solo Espíritu,
una sola esperanza nos llama.`,
      ru: `Если один плачет, весь дом склоняется.
Если один поёт, весь дом поднимается.

Нет лишней части, нет меньшей части.
Любовь связывает то, что разделяет страх.

Одно тело, один Дух,
одна надежда зовёт нас.`,
      en: `If one weeps, the whole house leans in.
If one sings, the whole house stands up.

There is no spare part, there is no lesser part.
Love binds what fear pulls apart.

One body, one Spirit,
one hope is calling us.`,
    },
  },
  {
    id: "silencio",
    number: 5,
    theme: "oracao",
    title: { pt: "Em silêncio te busco", es: "En silencio te busco", ru: "В тишине ищу Тебя", en: "In silence I seek you" },
    lyrics: {
      pt: `Em silêncio te busco, antes da palavra.
Ouve o que eu ainda não sei dizer.

Ensina a mão a abrir e o passo a esperar.
Fica no meio da nossa oração.

Em silêncio te busco.
Em silêncio me achas.`,
      es: `En silencio te busco, antes de la palabra.
Escucha lo que todavía no sé decir.

Enseña a la mano a abrirse y al paso a esperar.
Quédate en medio de nuestra oración.

En silencio te busco.
En silencio me hallas.`,
      ru: `В тишине ищу Тебя, прежде слова.
Услышь то, что я ещё не умею сказать.

Научи руку открываться, а шаг — ждать.
Побудь посреди нашей молитвы.

В тишине ищу Тебя.
В тишине Ты находишь меня.`,
      en: `In silence I seek you, before the words.
Hear what I still do not know how to say.

Teach the hand to open and the step to wait.
Stay in the middle of our prayer.

In silence I seek you.
In silence you find me.`,
    },
  },
  {
    id: "paz",
    number: 6,
    theme: "envio",
    title: { pt: "Vai em paz", es: "Ve en paz", ru: "Иди с миром", en: "Go in peace" },
    lyrics: {
      pt: `A bênção não fica presa no templo.
Ela segue o sapato e o caminho de volta.

Vai em paz, leva o pão, leva o nome.
Volta quando a casa acender de novo.

Vai em paz.
O Senhor vai contigo.`,
      es: `La bendición no queda presa en el templo.
Sigue al zapato y al camino de vuelta.

Ve en paz, lleva el pan, lleva el nombre.
Vuelve cuando la casa vuelva a encenderse.

Ve en paz.
El Señor va contigo.`,
      ru: `Благословение не остаётся в храме.
Оно идёт за обувью и за дорогой домой.

Иди с миром, неси хлеб, неси имя.
Вернись, когда дом снова зажжётся.

Иди с миром.
Господь идёт с тобой.`,
      en: `The blessing does not stay locked in the temple.
It follows the shoe and the road back home.

Go in peace, carry the bread, carry the name.
Come back when the house is lit again.

Go in peace.
The Lord goes with you.`,
    },
  },
];
