"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./SignInForm.module.css";

export default function SignInForm() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!identifier.trim() || !password) {
      setError("Please enter your phone number or email and your password.");
      return;
    }

    setError("");
    // TODO: connect this to your backend / auth provider later
    console.log({ identifier, remember });
  }

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Welcome back</h1>
      <p className={styles.subtitle}>Sign in to follow your reports and projects.</p>

      <button type="button" className={styles.googleBtn}>
        Continue with Google
      </button>

      <p className={styles.divider}>or use your phone or email</p>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="identifier" className={styles.label}>
          Phone number or email
        </label>
        <input
          id="identifier"
          type="text"
          autoComplete="username"
          placeholder="+94 77 123 4567"
          className={styles.input}
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
        />

        <div className={styles.labelRow}>
          <label htmlFor="password" className={styles.label}>
            Password
          </label>
          <Link href="/forgot-password" className={styles.link}>
            Forgot password?
          </Link>
        </div>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••••"
          className={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          Keep me signed in
        </label>

        {error && <p className={styles.error}>{error}</p>}

        <button type="submit" className={styles.submitBtn}>
          Sign in
        </button>
      </form>

      <p className={styles.footerText}>
        New to CivicConnect?{" "}
        <Link href="/signup" className={styles.link}>
          Create an account
        </Link>
      </p>

      <p className={styles.authorityText}>
        Are you a council or government officer?{" "}
        <Link href="/authority/signin" className={styles.underline}>
          Authority sign-in
        </Link>
      </p>
    </div>
  );
}