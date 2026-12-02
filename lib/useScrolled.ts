"use client";

import { useEffect, useState } from "react";

/** true depois que o usuário rolou mais que `vh` alturas de tela (ex.: passou do hero). Atualiza só ao mudar. */
export function useScrolledPast(vh = 0.7) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const check = () => setPast(window.scrollY > window.innerHeight * vh);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [vh]);
  return past;
}
