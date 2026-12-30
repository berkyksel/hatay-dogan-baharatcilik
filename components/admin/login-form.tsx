"use client";

import Image from "next/image";
import { useActionState } from "react";
import { loginAction } from "@/app/admin/actions";

const input = "mt-2 w-full rounded-xl border border-ink/20 bg-white px-4 py-3 outline-none focus:border-olive focus:ring-2 focus:ring-olive/20";

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, { error: null, username: "" });

  return (
    <div className="mx-auto max-w-md pt-[8vh]">
      <form action={action} className="rounded-3xl bg-white p-6 shadow-soft md:p-10">
        <Image src="/logo.png" alt="" width={64} height={64} className="h-16 w-16 mix-blend-multiply" />
        <h1 className="mt-5 font-serif text-3xl">Yönetim paneli</h1>
        <p className="mt-2 text-sm text-ink/65">Devam etmek için giriş yapın.</p>
        <label className="mt-7 block text-sm font-medium">
          Kullanıcı adı
          <input key={state.username} name="username" defaultValue={state.username} required autoComplete="username" autoCapitalize="none" className={input} />
        </label>
        <label className="mt-5 block text-sm font-medium">
          Şifre
          <input name="password" type="password" required autoComplete="current-password" className={input} />
        </label>
        {state.error && <p role="alert" className="mt-5 text-sm font-medium text-[#9c3f22]">{state.error}</p>}
        <button disabled={pending} className="mt-7 w-full rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-olive disabled:opacity-60">
          {pending ? "Giriş yapılıyor…" : "Giriş yap"}
        </button>
      </form>
    </div>
  );
}
