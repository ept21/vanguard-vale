import Link from "next/link";

const SITEMAP_SECTIONS = [
    {
        title: "Main",
        links: [
            { label: "Home", href: "/" },
            { label: "The Collection", href: "/collection" },
            { label: "Advisory", href: "/advisory" },
            { label: "The Journal", href: "/journal" },
            { label: "Heritage", href: "/about" },
            { label: "Contact", href: "/contact" },
        ]
    },
    {
        title: "Legal",
        links: [
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Terms of Service", href: "/terms" },
            { label: "Cookie Policy", href: "/cookies" },
        ]
    }
];

export default function SitemapPage() {
    return (
        <div className="min-h-screen bg-ebony text-paper pb-24">
            <section className="pt-32 pb-16 border-b border-white/5">
                <div className="container-custom">
                    <h1 className="font-serif text-5xl md:text-7xl tracking-tighter text-paper mb-6">
                        Sitemap
                    </h1>
                    <p className="font-sans text-paper/60 text-lg max-w-2xl leading-relaxed">
                        The architecture of our digital estate.
                    </p>
                </div>
            </section>

            <section className="container-custom py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {SITEMAP_SECTIONS.map((section) => (
                        <div key={section.title} className="space-y-8">
                            <h2 className="font-serif text-3xl text-gold border-b border-white/10 pb-4">{section.title}</h2>
                            <ul className="space-y-4">
                                {section.links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="font-sans text-paper/80 hover:text-gold transition-colors text-lg tracking-wide uppercase"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
