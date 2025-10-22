'use client';

import { useEffect, useState } from 'react';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import WhyChoose from '@/components/WhyChoose';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import Partners from '@/components/Partners';
import Portfolio from '@/components/Portfolio';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/content');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error('Failed to load content:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        <div className="text-white text-2xl">Failed to load content</div>
      </div>
    );
  }

  return (
    <main className="overflow-x-hidden">
      <Hero
        headline={data.hero.headline}
        subheadline={data.hero.subheadline}
        cta={data.hero.cta}
      />
      <About
        headline={data.about.headline}
        body={data.about.body}
        quote={data.about.quote}
      />
      <Services services={data.services} />
      <WhyChoose items={data.whyChoose} />
      <HowItWorks steps={data.howItWorks} />
      <Testimonials testimonials={data.testimonials} />
      <Pricing plans={data.pricing} />
      <Partners partners={data.partners} />
      <Portfolio items={data.portfolio} />
      <Contact contact={data.contact} services={data.services} />
      <Footer />
    </main>
  );
}
