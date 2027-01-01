"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="fr">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0B0B0D",
          color: "#F2EFE9",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "24px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "12px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#E85D3F",
          }}
        >
          Erreur critique
        </p>
        <h1 style={{ fontSize: "2.25rem", margin: "16px 0 12px" }}>
          Une erreur critique est survenue.
        </h1>
        <p style={{ color: "#9A9892", maxWidth: "420px", marginBottom: "28px" }}>
          Impossible d&apos;afficher la page pour le moment. Vous pouvez réessayer.
        </p>
        <button
          type="button"
          onClick={reset}
          style={{
            backgroundColor: "#E85D3F",
            color: "#0B0B0D",
            border: "none",
            borderRadius: "9999px",
            padding: "12px 24px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Réessayer
        </button>
      </body>
    </html>
  );
}
