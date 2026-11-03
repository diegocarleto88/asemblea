import { Browser } from "@capacitor/browser";
import { Capacitor } from "@capacitor/core";

export async function openExternal(url: string) {
  if (!url) return;
  if (/^(mailto:|tel:)/i.test(url)) {
    window.location.href = url;
    return;
  }
  if (Capacitor.isNativePlatform()) {
    await Browser.open({ url });
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
}

export function mapsEmbed(query: string) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`;
}

export function mapsDirections(query: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

export function uberDropoff(name: string, address: string, latitude: number | null, longitude: number | null) {
  const parts = ["action=setPickup", "pickup=my_location"];
  if (latitude !== null && longitude !== null) {
    parts.push(`dropoff[latitude]=${latitude}`, `dropoff[longitude]=${longitude}`);
  }
  parts.push(`dropoff[nickname]=${encodeURIComponent(name)}`, `dropoff[formatted_address]=${encodeURIComponent(address)}`);
  return `https://m.uber.com/ul/?${parts.join("&")}`;
}

export function instagramLink(handle: string) {
  const name = handle.replace(/^@/, "").trim();
  if (!name) return "";
  return `https://www.instagram.com/${encodeURIComponent(name)}/`;
}

export function whatsappLink(phone: string, text?: string) {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "";
  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${digits}${query}`;
}
