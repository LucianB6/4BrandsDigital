// app/about/page.tsx
export default function AboutPage() {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 space-y-12 text-lg">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold">About 4Brand Digital</h1>
          <p className="text-neutral-400">
            Digital branding and modern websites for small businesses.
          </p>
        </header>
  
        {/* Who We Are */}
        <section className="space-y-2">
          <h2 className="text-lg font-semibold">Who We Are</h2>
          <p className="text-neutral-300">
            We are a digital branding agency focused on helping small businesses build a strong and modern online presence.
            We create websites, visual identities, and structured digital content that reflect the real quality of your brand.
          </p>
        </section>
  
        {/* Why Small Businesses */}
        <section className="space-y-2">
          <h2 className="text-lg font-semibold">Why Small Businesses</h2>
          <p className="text-neutral-300">
            We work with local restaurants, clinics, and small shops because they move faster, communicate clearer and care
            deeply about their reputation. Our goal is to help them look as professional online as they already are offline.
          </p>
        </section>
  
        {/* How We Work */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">How We Work</h2>
          <ul className="space-y-1 text-neutral-300">
            <li>• Discovery &amp; Alignment</li>
            <li>• Design &amp; Build</li>
            <li>• Launch &amp; Support</li>
          </ul>
        </section>
  
        {/* Why Work With Us */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Why Work With Us</h2>
          <ul className="space-y-1 text-neutral-300">
            <li>• Clean, modern execution</li>
            <li>• Fast delivery</li>
            <li>• Clear communication</li>
            <li>• Branding + development expertise</li>
            <li>• Understanding of small business psychology</li>
          </ul>
        </section>
      </div>
    );
  }
  