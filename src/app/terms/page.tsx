
export default function TermsPage() {
    return (
        <div className="min-h-screen bg-paper text-ebony pb-24">
            <section className="pt-32 pb-16 border-b border-ebony/10">
                <div className="container-custom">
                    <h1 className="font-serif text-5xl md:text-7xl tracking-tighter text-ebony mb-6">
                        Terms of Service
                    </h1>
                    <p className="font-sans text-ebony/60 text-lg max-w-2xl leading-relaxed">
                        By engaging with Vanguard & Vale, you agree to the following terms governing the use of our consultancy and digital platforms.
                    </p>
                </div>
            </section>

            <section className="container-custom py-16 max-w-4xl mx-auto space-y-12">
                <div className="space-y-4">
                    <h2 className="font-serif text-3xl">1. Scope of Services</h2>
                    <p className="font-sans text-ebony/70 leading-relaxed">
                        Vanguard & Vale provides real estate advisory, acquisition, and management services. The content on this website is for general information purposes only and does not constitute financial or legal advice.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="font-serif text-3xl">2. Intellectual Property</h2>
                    <p className="font-sans text-ebony/70 leading-relaxed">
                        All content, trademarks, logos, and service marks displayed on this site are the property of Vanguard & Vale or third parties. You are not permitted to use these Marks without the prior written consent of Vanguard & Vale or such third party which may own the Mark.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="font-serif text-3xl">3. Confidentiality</h2>
                    <p className="font-sans text-ebony/70 leading-relaxed">
                        We operate under strict non-disclosure agreements (NDAs) for specific off-market opportunities. Unauthorized sharing of property details provided under confidence will result in immediate termination of services and potential legal action.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="font-serif text-3xl">4. Limitation of Liability</h2>
                    <p className="font-sans text-ebony/70 leading-relaxed">
                        In no event shall Vanguard & Vale, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="font-serif text-3xl">5. Governing Law</h2>
                    <p className="font-sans text-ebony/70 leading-relaxed">
                        These Terms shall be governed and construed in accordance with the laws of England and Wales, without regard to its conflict of law provisions.
                    </p>
                </div>
            </section>
        </div>
    );
}
