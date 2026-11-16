import type { Metadata } from "next";
import { LoginView } from "../../components/auth/LoginView";

export const metadata: Metadata = {
  title: "Sign In — Global Honeypot Network",
  description:
    "Secure authentication gateway for Global Honeypot Network. Monitor, analyze, and defend against real cyber attacks.",
};

export default function LoginPage() {
  return (
    <main className="fixed inset-0 h-screen max-h-screen w-screen max-w-full overflow-hidden bg-[#090d16]">
      <LoginView />
    </main>
  );
}
