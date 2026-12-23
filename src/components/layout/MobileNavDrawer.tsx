"use client";

import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { Menu, X, Phone, MessageCircle, ChevronLeft } from "lucide-react";
import { SITE_CONFIG, LEGACY_CATEGORIES } from "@/data/site-config";

interface MobileNavDrawerProps {
  currentPath: string;
}

export function MobileNavDrawer({ currentPath }: MobileNavDrawerProps) {
  const [cmsNav, setCmsNav] = useState<Array<{ label_he: string; url: string }>>([]);

  useEffect(() => {
    fetch("/api/public/cms")
      .then((r) => r.json())
      .then((d: { navigation?: Array<{ location: string; label_he: string; url: string }> }) => {
        if (d.navigation) {
          setCmsNav(d.navigation.filter((n) => n.location === "mobile"));
        }
      })
      .catch(() => {});
  }, []);
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappDefaultMessage
  )}`;

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-purple-200 text-[#4A1D6E] hover:bg-[#F7F4FA] transition-colors lg:hidden"
          aria-label="פתיחת תפריט ניווט"
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs" />
        <Dialog.Content
          dir="rtl"
          className="fixed inset-y-0 start-0 z-50 flex w-[86vw] max-w-sm flex-col bg-white shadow-2xl focus:outline-none"
        >
          <div className="flex items-center justify-between border-b border-purple-100 px-4 py-3">
            <Dialog.Title className="text-base font-bold text-[#4A1D6E]">
              {SITE_CONFIG.shortNameHe} - תפריט
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-600 hover:bg-[#F7F4FA] hover:text-[#4A1D6E]"
                aria-label="סגירת תפריט"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <nav aria-label="תפריט ניווט נייד" className="flex-1 overflow-y-auto px-4 py-4">
            <p className="mb-2 text-xs font-bold text-slate-500">קטגוריות מוצרים</p>
            <ul className="space-y-1">
              <li>
                <Dialog.Close asChild>
                  <Link
                    href="/catalog"
                    aria-current={currentPath === "/catalog" ? "page" : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-semibold transition-colors ${
                      currentPath === "/catalog"
                        ? "bg-[#F7F4FA] text-[#4A1D6E]"
                        : "text-[#171321] hover:bg-[#F7F4FA]"
                    }`}
                  >
                    <span>כל הקטלוג</span>
                    <ChevronLeft className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </Link>
                </Dialog.Close>
              </li>
              {LEGACY_CATEGORIES.map((cat) => {
                const href = `/catalog/${cat.slug}`;
                const isActive = currentPath === href;
                return (
                  <li key={cat.slug}>
                    <Dialog.Close asChild>
                      <Link
                        href={href}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-[#F7F4FA] font-bold text-[#4A1D6E]"
                            : "text-[#171321] hover:bg-[#F7F4FA]"
                        }`}
                      >
                        <span>{cat.nameHe}</span>
                        <ChevronLeft className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      </Link>
                    </Dialog.Close>
                  </li>
                );
              })}
            </ul>

            <hr className="my-4 border-purple-100" />

            <p className="mb-2 text-xs font-bold text-slate-500">מידע ושירות</p>
            <ul className="space-y-1">
              <li>
                <Dialog.Close asChild>
                  <Link
                    href="/#branding-methods"
                    className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#171321] hover:bg-[#F7F4FA]"
                  >
                    שיטות מיתוג
                  </Link>
                </Dialog.Close>
              </li>
              <li>
                <Dialog.Close asChild>
                  <Link
                    href="/about"
                    className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#171321] hover:bg-[#F7F4FA]"
                  >
                    אודות
                  </Link>
                </Dialog.Close>
              </li>
              <li>
                <Dialog.Close asChild>
                  <Link
                    href="/blog"
                    className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#171321] hover:bg-[#F7F4FA]"
                  >
                    מאמרים
                  </Link>
                </Dialog.Close>
              </li>
              <li>
                <Dialog.Close asChild>
                  <Link
                    href="/contact"
                    className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#171321] hover:bg-[#F7F4FA]"
                  >
                    צור קשר
                  </Link>
                </Dialog.Close>
              </li>
              {cmsNav.map((item) => (
                <li key={item.url}>
                  <Dialog.Close asChild>
                    <Link
                      href={item.url}
                      className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#171321] hover:bg-[#F7F4FA]"
                    >
                      {item.label_he}
                    </Link>
                  </Dialog.Close>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-purple-100 bg-[#F7F4FA] p-4 space-y-2">
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#4A1D6E] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#351252]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>חיוג מהיר: {SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#168A43] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#127337]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>הצעת מחיר בוואטסאפ</span>
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
