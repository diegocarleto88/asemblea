import { useState, type SyntheticEvent } from "react";
import { appConfig } from "../config";
import { useLibrary } from "../content/library";
import { useI18n } from "../i18n/LanguageContext";
import { openExternal, whatsappLink } from "../lib/openExternal";

function showPixLogo(event: SyntheticEvent<HTMLImageElement>) {
  const img = event.currentTarget;
  if (img.dataset.clean === "1") return;
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.drawImage(img, 0, 0);
  const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const pixels = frame.data;
  for (let i = 0; i < pixels.length; i += 4) {
    const red = pixels[i];
    const green = pixels[i + 1];
    const blue = pixels[i + 2];
    const flat = Math.abs(red - green) < 14 && Math.abs(green - blue) < 14 && red > 185;
    if (flat) pixels[i + 3] = 0;
  }
  ctx.putImageData(frame, 0, 0);
  img.dataset.clean = "1";
  img.src = canvas.toDataURL("image/png");
}

export function GenerosityPage() {
  const { t } = useI18n();
  const { branches } = useLibrary();
  const [copied, setCopied] = useState(false);
  const centro = branches.find((branch) => branch.id === "centro") ?? branches[0];
  const whatsapp = centro?.phoneTel ? whatsappLink(centro.phoneTel) : "";

  async function copyPix() {
    const key = appConfig.pixKey;
    try {
      await navigator.clipboard.writeText(key);
    } catch {
      const input = document.createElement("textarea");
      input.value = key;
      input.setAttribute("readonly", "");
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(true);
  }

  return (
    <section className="page">
      <h1 className="page-title">{t.generosityTitle}</h1>
      <p className="lead">{t.generosityLead}</p>
      <h2 className="section">{t.offer}</h2>
      <button type="button" className="pix" onClick={() => void copyPix()}>
        <img className="pix-mark" src="/pix.jpg" alt="" onLoad={showPixLogo} />
        <span>
          <span className="pix-name">PIX</span>
          <span className="pix-key">{appConfig.pixKey}</span>
        </span>
      </button>
      <p className="quiet">{copied ? t.pixCopied : t.pixCopy}</p>
      <h2 className="section">{t.tither}</h2>
      {whatsapp && (
        <button type="button" className="btn whatsapp" onClick={() => void openExternal(whatsapp)}>
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10.1 10.1 0 0 0 4.65 1.12h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.89c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.12.1-1.81-.11-.42-.13-.95-.3-1.64-.59-2.88-1.24-4.76-4.14-4.9-4.33-.14-.2-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.26-.28.57-.35.76-.35h.55c.17 0 .41-.07.64.49.24.58.82 2 .89 2.15.07.14.12.32.02.51-.1.2-.14.32-.28.49-.14.17-.29.38-.42.51-.14.14-.28.29-.12.56.16.27.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.21 1.37.27.14.43.12.59-.07.16-.2.68-.79.86-1.06.18-.27.36-.23.6-.14.24.09 1.54.73 1.8.86.26.13.44.2.5.31.07.11.07.65-.17 1.33z"
            />
          </svg>
          {t.whatsapp}
        </button>
      )}
    </section>
  );
}
