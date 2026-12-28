import type { Metadata } from "next";
import BrandPanel from "@/app/components/SignIn/BrandPanel";
import SignUpForm from "@/app/components/SignUp/SignUpForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Create your account – CivicConnect",
};

export default function SignUpPage() {
  return (
    <div className={styles.page}>
      <BrandPanel compact />
      <main className={styles.formSide}>
        <SignUpForm />
      </main>
    </div>
  );
}
