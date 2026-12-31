"use client";

import { useEffect } from "react";

/**
 * Mantém o título da aba sincronizado com o idioma escolhido.
 * O gerenciador de metadata do Next pode restaurar o título estático em pt-BR
 * durante a hidratação; o observador garante que o título traduzido prevaleça.
 */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    const apply = () => {
      if (document.title !== title) document.title = title;
    };

    document.title = title;

    let observer: MutationObserver | null = null;
    if (typeof MutationObserver !== "undefined") {
      observer = new MutationObserver(apply);
      observer.observe(document.head, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    }

    const timeout = window.setTimeout(apply, 0);
    const frame = window.requestAnimationFrame(apply);

    return () => {
      window.clearTimeout(timeout);
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [title]);
}
