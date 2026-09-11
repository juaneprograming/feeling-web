import Link from "next/link";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

const categoriaLinks = [
    { href: "/categorias/artistas", label: "Artistas" },
    { href: "/categorias/cine-tv", label: "Cine & TV" },
    { href: "/categorias/deportistas", label: "Deportistas" },
    { href: "/categorias/mini-cd", label: "Mini CD" },
    { href: "/categorias/soy-noticia", label: "Soy Noticia" },
];

const ayudaLinks = [
    { href: "/personaliza", label: "Personaliza tu cuadro" },
    { href: "/pedidos", label: "Mis pedidos" },
    { href: `https://wa.me/${WHATSAPP_NUMBER}`, label: "Contáctanos por WhatsApp" },
];

export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-secondary text-secondary-foreground mt-16">
            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="col-span-2 md:col-span-1">
                    <p className="text-xl font-bold mb-3">Feeling</p>
                    <p className="text-sm text-secondary-foreground/70">
                        Cuadros personalizados de música, cine, series, deporte y anime — listos para colgar.
                    </p>
                </div>

                <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-secondary-foreground/60 mb-3">
                        Categorías
                    </p>
                    <ul className="flex flex-col gap-2">
                        {categoriaLinks.map((link) => (
                            <li key={link.href}>
                                <Link href={link.href} className="text-sm hover:text-accent transition-colors">
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-secondary-foreground/60 mb-3">
                        Ayuda
                    </p>
                    <ul className="flex flex-col gap-2">
                        {ayudaLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    target={link.href.startsWith("http") ? "_blank" : undefined}
                                    className="text-sm hover:text-accent transition-colors"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-secondary-foreground/60 mb-3">
                        Síguenos
                    </p>
                    <div className="flex gap-3">
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                            className="hover:text-accent transition-colors"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                            </svg>
                            </a>
                            {/* TikTok no está en lucide-react; usamos un ícono SVG propio */}
                            <a
                                href="https://tiktok.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="TikTok"
                                className="hover:text-accent transition-colors"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
                                </svg>
                            </a>
                    </div>
                </div>
            </div>

            <div className="border-t border-white/10 py-4 text-center text-xs text-secondary-foreground/60">
                © {year} Feeling. Todos los derechos reservados.
            </div>
        </footer>
    );
}