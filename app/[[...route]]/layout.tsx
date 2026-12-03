import type { ReactNode } from "react";
import "../site.css";
export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ route?: string[] }>;
}) {
  const { route } = await params;
  return (
    <html lang={route?.[0] === "en" ? "en" : "pt-BR"}>
      <body>{children}</body>
    </html>
  );
}
