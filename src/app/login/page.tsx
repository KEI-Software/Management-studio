import type { Metadata } from "next";
import Link from "next/link";
import { KeiLogo } from "@/components/logo";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Ingresar" };

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(ellipse_at_top,oklch(0.55_0.25_264/0.18),transparent_60%)] px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <KeiLogo size={56} className="mx-auto mb-4 h-14 w-14" />
          <h1 className="text-2xl tracking-tight text-zinc-50">KEI Management Studio</h1>
          <p className="mt-1 text-sm text-zinc-400">Acceso exclusivo del equipo</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6">
          <LoginForm />
        </div>
        <p className="mt-6 text-center text-sm text-zinc-500">
          ¿No tenés cuenta?{" "}
          <Link href="/registro" className="font-medium text-brand-light hover:text-zinc-50">
            Crear cuenta
          </Link>
        </p>
      </div>
    </main>
  );
}
