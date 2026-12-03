import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertCircle } from "lucide-react";
import { Button, Card, CardBody, Input } from "../components/ui";
import { loginUser } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Logo from "../components/brand/Logo";
import { APP_NAME } from "../lib/brand";
import styles from "./LoginPage.module.css";

const takeNotice = () => { try { const n = sessionStorage.getItem("auth-notice"); sessionStorage.removeItem("auth-notice"); return n || ""; } catch { return ""; } };

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(takeNotice);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      const data = await loginUser(email, password);
      login(data.user, data.accessToken, data.refreshToken);
      navigate("/dashboard");
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  };

  return (
    <main className={styles.page}>
      <div className={styles.box}>
        <div className={styles.brand}><Logo size={128} decorative /><span className={styles.name}>{APP_NAME}</span></div>
        <Card className={styles.card}>
          <CardBody>
            <h1 className={styles.title}>Sign in</h1>
            <p className={styles.sub}>Use the account your administrator created for you.</p>
            {error && <p role="alert" className={styles.error}><AlertCircle size={16} aria-hidden="true" /> {error}</p>}
            <form onSubmit={submit} className={styles.form} noValidate>
              <Input label="Email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
              <Input label="Password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <Button type="submit" variant="primary" size="lg" loading={loading} disabled={!email || !password}>Sign in</Button>
            </form>
          </CardBody>
        </Card>
      </div>
    </main>
  );
}
