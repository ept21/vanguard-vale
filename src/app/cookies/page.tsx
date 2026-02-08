export default function CookiesPage() {
    return (
        <div className="min-h-screen bg-paper text-ebony pb-24">
            <section className="pt-32 pb-16 border-b border-ebony/10">
                <div className="container-custom">
                    <h1 className="font-serif text-5xl md:text-7xl tracking-tighter text-ebony mb-6">
                        Cookie Policy
                    </h1>
                    <p className="font-sans text-ebony/60 text-lg max-w-2xl leading-relaxed">
                        Transparency in our digital footprint.
                    </p>
                </div>
            </section>

            <section className="container-custom py-16 max-w-4xl space-y-12">
                <div className="space-y-4">
                    <h2 className="font-serif text-3xl text-ebony">1. Usage</h2>
                    <p className="font-sans text-ebony/80 leading-relaxed">
                        We use essential cookies to ensure the secure and efficient operation of our digital estate.
                        These include session tokens for the Private Office portal and security verification.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="font-serif text-3xl text-ebony">2. Analytics</h2>
                    <p className="font-sans text-ebony/80 leading-relaxed">
                        To refine our advisory services, we employ anonymous analytics to understand user journeys.
                        This data is aggregated and never personally identifiable.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="font-serif text-3xl text-ebony">3. Management</h2>
                    <p className="font-sans text-ebony/80 leading-relaxed">
                        You may disable cookies via your browser settings, though this may restrict access to
                        certain secure areas of the platform.
                    </p>
                </div>
            </section>
        </div>
    );
}
