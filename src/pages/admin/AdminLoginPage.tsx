import { type FormEvent, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAdmin } from "../../admin/auth";
import { useI18n } from "../../i18n/LanguageContext";

export function AdminLoginPage() {
  const { t } = useI18n();
  const { authed, hasPassword, setup, login } = useAdmin();
  const [password, setPassword] = useState("");
  const [again, setAgain] = useState("");
  const [error, setError] = useState("");

  if (authed) return <Navigate to="/admin" replace />;

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (password.length < 6) {
      setError(t.admin.shortPassword);
      return;
    }
    if (!hasPassword) {
      if (password !== again) {
        setError(t.admin.mismatch);
        return;
      }
      await setup(password);
      return;
    }
    const ok = await login(password);
    if (!ok) setError(t.admin.wrongPassword);
  }

  return (
    <section className="page">
      <h1 className="page-title">{t.admin.loginTitle}</h1>
      <p className="lead">{hasPassword ? t.admin.loginLead : t.admin.setupLead}</p>
      <form className="stack card" onSubmit={(event) => void onSubmit(event)}>
        <label>
          {t.admin.password}
          <input
            type="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setError("");
            }}
            autoComplete={hasPassword ? "current-password" : "new-password"}
            required
          />
        </label>
        {!hasPassword && (
          <label>
            {t.admin.passwordAgain}
            <input
              type="password"
              value={again}
              onChange={(event) => {
                setAgain(event.target.value);
                setError("");
              }}
              autoComplete="new-password"
              required
            />
          </label>
        )}
        {error && <p className="quiet">{error}</p>}
        <button type="submit" className="btn">
          {hasPassword ? t.admin.enter : t.admin.createPassword}
        </button>
      </form>
    </section>
  );
}
