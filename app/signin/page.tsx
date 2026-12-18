import type { Metadata } from "next";
import BrandPanel from "@/app/components/SignIn/BrandPanel";
import SignInForm from "@/app/components/SignIn/SignInForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Sign in – CivicConnect",
};

export default function SignInPage() {
  return (
    <div className={styles.page}>
      <BrandPanel />
      <main className={styles.formSide}>
        <SignInForm />
      </main>
    </div>
  );
}