

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-paper text-ebony pb-24">
            <section className="pt-32 pb-16 border-b border-ebony/10">
                <div className="container-custom">
                    <h1 className="font-serif text-5xl md:text-7xl tracking-tighter text-ebony mb-6">
                        Privacy Policy
                    </h1>
                    <p className="font-sans text-ebony/60 text-lg max-w-2xl leading-relaxed">
                        Your trust is our paramount asset. We are committed to protecting your personal data with the same discretion we apply to your property interests.
                    </p>
                </div>
            </section>

            <section className="container-custom py-16 max-w-4xl mx-auto space-y-12">
                <div className="space-y-4">
                    <h2 className="font-serif text-3xl">1. Information Collection</h2>
                    <p className="font-sans text-ebony/70 leading-relaxed">
                        We collect information you provide directly to us when inquiring about properties, subscribing to "The Weekend Briefing," or engaging our advisory services. This may include your name, contact details, investment criteria, and financial parameters tailored to off-market acquisitions.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="font-serif text-3xl">2. Use of Information</h2>
                    <p className="font-sans text-ebony/70 leading-relaxed">
                        We use your information to:
                        <ul className="list-disc pl-5 mt-2 space-y-2">
                            <li>Provide, maintain, and improve our services.</li>
                            <li>Process transactions and send related information.</li>
                            <li>Send technical notices, updates, security alerts, and support messages.</li>
                            <li>Respond to your comments, questions, and requests.</li>
                            <li>Communicate with you about products, services, offers, promotions, rewards, and events offered by Vanguard & Vale.</li>
                        </ul>
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="font-serif text-3xl">3. Data Security</h2>
                    <p className="font-sans text-ebony/70 leading-relaxed">
                        We implement rigorous security measures designed to protect your data from unauthorized access, disclosure, alteration, and destruction. Our digital infrastructure is fortified with enterprise-grade encryption.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="font-serif text-3xl">4. Third-Party Sharing</h2>
                    <p className="font-sans text-ebony/70 leading-relaxed">
                        We do not sell your personal data. We may share information with trusted third-party service providers who assist us in operating our website, conducting our business, or serving our users, so long as those parties agree to keep this information confidential.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="font-serif text-3xl">5. Contact Us</h2>
                    <p className="font-sans text-ebony/70 leading-relaxed">
                        If you have any questions about this Privacy Policy, please contact our Data Protection Officer at <a href="mailto:privacy@vanguardvale.com" className="text-navy hover:text-gold transition-colors underline decoration-gold/30 underline-offset-4">privacy@vanguardvale.com</a>.
                    </p>
                </div>
            </section>
        </div>
    );
}
