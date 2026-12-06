import { useEffect, useState } from "react";
import files from "virtual:gallery-files";
import { textOf } from "../content/library";
import { albums } from "../data/gallery";
import { useI18n } from "../i18n/LanguageContext";

function mediaUrl(folder: string, name: string) {
  return `/${folder}/${encodeURIComponent(name)}`;
}

function isVideo(name: string) {
  return name.toLowerCase().endsWith(".mp4");
}

function AlbumStrip({
  folder,
  names,
  title,
  onOpen,
}: {
  folder: string;
  names: string[];
  title: string;
  onOpen: (src: string) => void;
}) {
  const photos = names.filter((name) => !isVideo(name));
  if (photos.length === 0) return null;
  return (
    <div className="gallery-carousel">
      {photos.map((name) => {
        const src = mediaUrl(folder, name);
        return (
          <button key={name} type="button" className="gallery-thumb" onClick={() => onOpen(src)} aria-label={title}>
            <img src={src} alt="" loading="lazy" />
          </button>
        );
      })}
    </div>
  );
}

export function GalleryPage() {
  const { lang, t } = useI18n();
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section className="page">
      <h1 className="page-title">{t.galleryTitle}</h1>
      <p className="lead">{t.galleryLead}</p>
      <nav className="gallery-index" aria-label={t.galleryTitle}>
        {albums.map((album) => {
          const title = textOf(album.title, lang);
          return (
            <div key={album.id} className="gallery-index-item">
              <a
                href={`#${album.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  document.getElementById(album.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                {title}
              </a>
              <AlbumStrip
                folder={album.folder}
                names={files[album.folder] ?? []}
                title={title}
                onOpen={setOpen}
              />
            </div>
          );
        })}
      </nav>
      {albums.map((album) => {
        const names = files[album.folder] ?? [];
        const title = textOf(album.title, lang);
        return (
          <section key={album.id} id={album.id} className="gallery-section">
            <h2 className="section">{title}</h2>
            {names.length === 0 ? (
              <p className="quiet">{t.galleryEmpty}</p>
            ) : (
              <div className="gallery-grid">
                {names.map((name) => {
                  const src = mediaUrl(album.folder, name);
                  if (isVideo(name)) {
                    return <video key={name} src={src} controls playsInline preload="metadata" />;
                  }
                  return (
                    <button key={name} type="button" className="gallery-photo" onClick={() => setOpen(src)} aria-label={title}>
                      <img src={src} alt="" />
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        );
      })}
      {open && (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <img src={open} alt="" />
        </div>
      )}
    </section>
  );
}
