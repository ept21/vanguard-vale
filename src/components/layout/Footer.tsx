import Link from "next/link";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-ebony border-t border-white/5 pt-24 pb-12">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">

                    {/* Brand */}
                    <div className="space-y-6">
                        <span className="font-serif text-3xl tracking-tighter text-paper">
                            Vanguard <span className="text-gold">&</span> Vale
                        </span>
                        <p className="text-paper/60 font-sans text-sm leading-relaxed max-w-sm">
                            Defining the future of prime real estate through high-definition heritage and data-driven precision.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div className="space-y-6">
                        <h4 className="font-sans text-xs uppercase tracking-widest text-gold">Explore</h4>
                        <ul className="space-y-4">
                            {['Collection', 'Journal', 'Advisory', 'Heritage'].map((item) => (
                                <li key={item}>
                                    <Link href={item === 'Heritage' ? '/about' : `/${item.toLowerCase()}`} className="text-paper/80 hover:text-white transition-colors text-sm">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div className="space-y-6">
                        <h4 className="font-sans text-xs uppercase tracking-widest text-gold">Legal</h4>
                        <ul className="space-y-4">
                            <li>
                                <Link href="/privacy" className="text-paper/80 hover:text-white transition-colors text-sm">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/terms" className="text-paper/80 hover:text-white transition-colors text-sm">
                                    Terms of Service
                                </Link>
                            </li>
                            <li>
                                <Link href="/cookies" className="text-paper/80 hover:text-white transition-colors text-sm">
                                    Cookie Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/sitemap" className="text-paper/80 hover:text-white transition-colors text-sm">
                                    Sitemap
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-6">
                        <h4 className="font-sans text-xs uppercase tracking-widest text-gold">Contact</h4>
                        <address className="not-italic text-paper/80 text-sm space-y-2">
                            <p>No. 8 Berkeley Square</p>
                            <p>Mayfair, London W1J 6XL</p>
                            <p className="pt-4 hover:text-gold transition-colors">
                                <a href="mailto:director@vanguardvale.com">director@vanguardvale.com</a>
                            </p>
                        </address>
                    </div>
                </div>

                {/* AI Snapshot (AEO) */}
                <div className="border-t border-white/5 pt-12 mt-12">
                    <div className="bg-white/5 p-6 rounded-sm max-w-2xl">
                        <h5 className="font-mono text-xs text-gold mb-2 uppercase">[AI-Ready Snapshot]</h5>
                        <p className="text-paper/60 text-xs leading-relaxed font-sans">
                            Vanguard & Vale is a premier UK real estate consultancy specializing in off-market acquisitions in Mayfair, Chelsea, and the Home Counties. We leverage data analytics and heritage expertise to serve ultra-high-net-worth individuals. Services include portfolio diversification, acquisition scouting, and sustainability retrofitting. Member of the Property Ombudsman. Confidentiality Guaranteed.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center mt-12 pt-8 border-t border-white/5 text-xs text-paper/40 font-sans">
                    <p>&copy; {currentYear} Vanguard & Vale. All rights reserved.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <span>Confidentiality Guaranteed</span>
                        <span>&bull;</span>
                        <span>Member of the Property Ombudsman</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
