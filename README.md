# Asemblea

Aplicativo híbrido da assembleia, pronto para gerar o projeto Android da Play Store. A interface é React; o pacote nativo é Capacitor.

O app abre sem login. O link de entrar é opcional e não trava hinário, agenda, Bíblia, palavra do dia, generosidade, testemunhos nem contato.

## O que ajustar antes de publicar

Em `src/config.ts`:

- `loginUrl` — página de login externa. Vazio mostra só o nome local, que fica neste aparelho.
- `offeringUrl` e `titherUrl` — páginas de oferta e de dízimo.
- telefone, WhatsApp, e-mail, endereço, horários e mapa.

Conteúdo de exemplo, para trocar pelo da assembleia:

- `src/data/songs.ts` — hinário. As canções atuais são originais de demonstração. Não coloque letra de hinário com direitos autorais sem licença.
- `src/data/events.ts` — agenda.
- `src/data/testimonies.ts` — testemunhos, só com permissão de quem conta.

O identificador do pacote Android está em `capacitor.config.json` (`br.asemblea.app`). Mude antes da primeira publicação se quiser outro; depois de publicado ele não pode mudar.

## Bíblia

A leitura pede internet. Português usa a Bíblia Livre, espanhol usa a Reina-Valera 1909, inglês usa a World English Bible e russo usa o Sinodal. As quatro podem ser distribuídas num aplicativo. A Bíblia Livre pede atribuição, que aparece na leitura e em Sobre.

O Bible Gateway não entra no app: o texto de lá não tem licença para ser republicado.

A palavra do dia sorteia um versículo só na primeira vez do dia. Abrir de novo, ou trocar o idioma, mantém a mesma referência até a meia-noite no fuso de `timeZone`.

## Rodar no navegador

```bash
npm install
npm run dev
```

## Gerar o Android

É preciso Node, Android Studio e um JDK 21.

```bash
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

No Android Studio: troque o ícone, assine o app e gere o Android App Bundle (AAB) para a Play Console.

`npm run cap:android` faz o build web, sincroniza e abre o Android Studio nas próximas vezes.

Na Play Console, informe uma política de privacidade. O app não exige conta. O nome opcional fica só no aparelho. Bíblia e palavra do dia consultam `bible.helloao.org`. Login, oferta e dízimo abrem páginas externas. Confira as regras da loja para links de doação: eles não desbloqueiam conteúdo do app, só saem para o site da assembleia.
