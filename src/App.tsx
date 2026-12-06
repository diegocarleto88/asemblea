import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AdminProvider } from "./admin/auth";
import { Shell } from "./components/Shell";
import { LibraryProvider } from "./content/library";
import { LanguageProvider } from "./i18n/LanguageContext";
import { AboutPage } from "./pages/AboutPage";
import { AdminContactPage } from "./pages/admin/AdminContactPage";
import { AdminEventForm, AdminEventsPage } from "./pages/admin/AdminEventsPage";
import { AdminGuard } from "./pages/admin/AdminGuard";
import { AdminHomePage } from "./pages/admin/AdminHomePage";
import { AdminLoginPage } from "./pages/admin/AdminLoginPage";
import { AdminSongForm, AdminSongsPage } from "./pages/admin/AdminSongsPage";
import { AgendaPage } from "./pages/AgendaPage";
import { BibleBookPage } from "./pages/BibleBookPage";
import { BibleChapterPage } from "./pages/BibleChapterPage";
import { BiblePage } from "./pages/BiblePage";
import { ContactPage } from "./pages/ContactPage";
import { GalleryPage } from "./pages/GalleryPage";
import { GenerosityPage } from "./pages/GenerosityPage";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { MorePage } from "./pages/MorePage";
import { SongPage } from "./pages/SongPage";
import { SongsPage } from "./pages/SongsPage";
import { TestimoniesPage } from "./pages/TestimoniesPage";
import { WordPage } from "./pages/WordPage";
import { SessionProvider } from "./session";

export function App() {
  return (
    <LanguageProvider>
      <SessionProvider>
        <LibraryProvider>
          <AdminProvider>
            <BrowserRouter>
              <Routes>
                <Route element={<Shell />}>
                  <Route index element={<HomePage />} />
                  <Route path="cancoes" element={<SongsPage />} />
                  <Route path="cancoes/:songId" element={<SongPage />} />
                  <Route path="agenda" element={<AgendaPage />} />
                  <Route path="biblia" element={<BiblePage />} />
                  <Route path="biblia/:bookId" element={<BibleBookPage />} />
                  <Route path="biblia/:bookId/:chapter" element={<BibleChapterPage />} />
                  <Route path="palavra" element={<WordPage />} />
                  <Route path="generosidade" element={<GenerosityPage />} />
                  <Route path="testemunhos" element={<TestimoniesPage />} />
                  <Route path="galeria" element={<GalleryPage />} />
                  <Route path="contato" element={<ContactPage />} />
                  <Route path="entrar" element={<LoginPage />} />
                  <Route path="mais" element={<MorePage />} />
                  <Route path="sobre" element={<AboutPage />} />
                  <Route path="admin/entrar" element={<AdminLoginPage />} />
                  <Route path="admin" element={<AdminGuard />}>
                    <Route index element={<AdminHomePage />} />
                    <Route path="eventos" element={<AdminEventsPage />} />
                    <Route path="eventos/:eventId" element={<AdminEventForm />} />
                    <Route path="cancoes" element={<AdminSongsPage />} />
                    <Route path="cancoes/:songId" element={<AdminSongForm />} />
                    <Route path="contato" element={<AdminContactPage />} />
                  </Route>
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </AdminProvider>
        </LibraryProvider>
      </SessionProvider>
    </LanguageProvider>
  );
}
