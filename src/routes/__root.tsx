import { Outlet, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";

import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#050608" },
      { title: "Tiago Smart — Assistência Técnica Especializada em Smartphones | Campinas" },
      { name: "description", content: "Assistência técnica premium em smartphones com garantia de 6 meses. Especialistas Apple, reparo no mesmo dia, peças de alta qualidade. Campinas - SP." },
      { property: "og:title", content: "Tiago Smart — Assistência Técnica Especializada em Smartphones | Campinas" },
      { property: "og:description", content: "Assistência técnica premium em smartphones com garantia de 6 meses. Especialistas Apple, reparo no mesmo dia, peças de alta qualidade. Campinas - SP." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Tiago Smart — Assistência Técnica Especializada em Smartphones | Campinas" },
      { name: "twitter:description", content: "Assistência técnica premium em smartphones com garantia de 6 meses. Especialistas Apple, reparo no mesmo dia, peças de alta qualidade. Campinas - SP." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/3nLGAeJgXOMJIvLtMGLS9T9RXaZ2/social-images/social-1783111709462-BRINDE-2.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/3nLGAeJgXOMJIvLtMGLS9T9RXaZ2/social-images/social-1783111709462-BRINDE-2.webp" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <>
      <Outlet />
      <Toaster position="top-center" />
    </>
  );
}

