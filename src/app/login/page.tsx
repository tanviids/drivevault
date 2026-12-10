"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Eye, EyeOff } from "lucide-react";

export default function Login() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password.length < 6) { setError("Your password must be at least six characters."); return; }
    const user = { email, name: email.split("@")[0] || "Guest" };
    sessionStorage.setItem("drivevault.user", JSON.stringify(user));
    router.push(params.get("next") || "/dashboard");
  }

  return <section className="login-page">
    <div className="login-image">
      <span>DRIVEVAULT / CUSTOMER ACCESS</span>
      <p>A little more<br/>room for <em>the road.</em></p>
      <small>MUMBAI · INDIA</small>
    </div>
    <div className="login-panel">
      <p className="eyebrow">CUSTOMER SIGN IN</p>
      <h1>Welcome back.</h1>
      <p className="login-intro">Sign in to see your reservations and keep your trip details together.</p>
      <form className="auth-form login-form" onSubmit={submit}>
        <label htmlFor="login-email">Email address</label>
        <input id="login-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com"/>
        <label htmlFor="login-password">Password</label>
        <div className="password-field"><input id="login-password" type={showPassword ? "text" : "password"} autoComplete="current-password" minLength={6} required value={password} onChange={(event) => setPassword(event.target.value)}/><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={16}/> : <Eye size={16}/>}</button></div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button-dark login-submit">Sign in <ArrowRight size={16}/></button>
      </form>
      <div className="login-create"><span>New to DRIVEVAULT?</span><Link href="/register">Create an account <ArrowRight size={14}/></Link></div>
      <p className="demo-login-note">Demo sign-in: use any valid email and a password of six or more characters. Accounts are not verified or securely stored in this demo.</p>
    </div>
  </section>;
}
