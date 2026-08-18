import type { Metadata } from "next";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "@fontsource/roboto/900.css";
import "@fontsource/roboto/900-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hora Certa — Calculadora de valor por hora",
  description: "Calcule quanto cobrar por um serviço ou descubra quanto suas horas de trabalho renderam.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
