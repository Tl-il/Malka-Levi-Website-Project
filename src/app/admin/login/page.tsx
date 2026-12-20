"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SITE_CONFIG } from "@/data/site-config";
import { Lock, Mail } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setError(data.error || "פרטי ההתחברות שגויים. אנא בדוק את האימייל והסיסמה.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("אירעה שגיאה בהתחברות. נסה שוב בעוד רגע.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[#F7F4FA] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-purple-100 bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#4A1D6E] text-white">
            <Lock className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold text-[#171321]">
            כניסה למערכת הניהול
          </h1>
          <p className="mt-1 text-sm text-slate-600">{SITE_CONFIG.businessNameHe}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="mb-1.5 block text-sm font-medium text-[#171321]">
              דוא&quot;ל מנהל
            </label>
            <div className="relative">
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="h-11 w-full rounded-lg border border-purple-200 ps-10 pe-3 text-sm focus:border-[#4A1D6E] focus:outline-none"
                dir="ltr"
              />
              <Mail className="absolute start-3 top-3 h-5 w-5 text-slate-400" aria-hidden="true" />
            </div>
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-1.5 block text-sm font-medium text-[#171321]">
              סיסמה
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 w-full rounded-lg border border-purple-200 px-3 text-sm focus:border-[#4A1D6E] focus:outline-none"
              dir="ltr"
            />
          </div>

          <div className="min-h-[20px]">
            {error && (
              <p role="alert" className="text-sm font-medium text-red-600">
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#4A1D6E] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#351252] disabled:opacity-60"
          >
            {loading ? "מתחבר..." : "התחבר למערכת"}
          </button>
        </form>
      </div>
    </div>
  );
}
