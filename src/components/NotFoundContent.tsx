"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { HTML_LANG } from "@/i18n/config";
import { useI18n } from "@/i18n/useI18n";
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { AsteriskMark } from "./icons";

export default function NotFoundContent() {
  const { locale, t } = useI18n();
  const copy = t.notFound;

  useDocumentTitle(`${copy.metaTitle} — Victor Alves de Almeida`);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale];
  }, [locale]);

  return (
    <main className="not-found">
      <div className="not-found__grid" aria-hidden="true" />
      <div className="not-found__content">
        <AsteriskMark className="not-found__asterisk" />
        <p className="eyebrow">
          <span className="eyebrow__index">404</span>
          <span>{copy.eyebrow}</span>
        </p>
        <h1>{copy.title}</h1>
        <p>{copy.text}</p>
        <Link className="btn btn--primary" href="/">
          <ArrowLeft size={17} aria-hidden="true" />
          {copy.back}
        </Link>
      </div>
    </main>
  );
}
