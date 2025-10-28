
// src/app/[locale]/page.tsx
import LightRays from '@/components/homeComponents/LightRays';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import LatestNews from '@/components/homeComponents/LatestNews';
import SplitText from '@/components/homeComponents/SplitText';
import LogosMarquee from '@/components/homeComponents/LogosMarquee';
import AboutSection from '@/components/homeComponents/about-section';
import LeadershipMessages from '@/components/homeComponents/leadership-messages';
import { CardSpotlightDemo } from '@/components/homeComponents/CardSpotlightDemo';
import GasRegSection from '@/components/homeComponents/gasreg-section';
import VideoSection from '@/components/homeComponents/VideoSection';
import BackToTop from '@/components/ui/BackToTop';
import NumbersSpeaks from '@/components/homeComponents/NumbersSpeaks';
import GallerySection from '@/components/homeComponents/GallerySection';
import { WhyChooseUsSection } from '@/components/why-choose-us-section';

import { WavyBackgroundDemo } from '@/components/WavyBackgroundDemo';
import LocationSection from '@/components/homeComponents/LocationSection';
import LeadGenPopup from '@/components/ui/LeadGenPopup';



export default function HomePage() {


  return (
    <>
      <div id="home" style={{ width: '100%', height: '100vh', position: 'relative' }}>
        <video
          className="
            absolute inset-0 w-full 
            sm:h-[100%] h-[90%]  
            object-cover z-0
            object-[center_top] 
          "
          src="https://gasreg.org/wp-content/uploads/2025/01/GASREG.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <LightRays
          raysOrigin="top-center"
          raysColor="#00ffff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays z-10 pointer-events-none"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center px-4">
          <div className="max-w-2xl text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Discover Smart Gas Solutions
            </h1>
            <p className="mt-4 text-base sm:text-lg md:text-xl text-gray-200">
              An integrated platform to efficiently manage gas resources with a seamless experience across all devices.
            </p>
            <div className="mt-6 ">
              <LeadGenPopup
                trigger={
                  <button
                    className="inline-block rounded-md bg-[#00a997] hover:bg-gray-500 text-white px-6 py-3 text-sm sm:text-base font-medium transition-colors "
                  >
                    Get Started
                  </button>
                }
              />
            </div>
          </div>
        </div>
      </div>

      <div id="latest-news" className="relative z-20 lg:mt-20">
        <LatestNews />
      </div>
      <div id="about-us" className="relative z-20 mt-6">
        <AboutSection />
      </div>
      <div id="leadership-messages" className="relative z-20 mt-6 pb-15">
        <LeadershipMessages />
      </div>
      <div id="card-spotlight" className="relative z-20 mt-6 pb-15">
        <CardSpotlightDemo />
      </div>
      <div id="market-participants" className="relative z-20  flex items-center justify-center pb-15 flex flex-col jus">
        <SplitText
          text="Market Participants"
          className="text-2xl sm:text-5xl md:text-2xl lg:text-5xl font-bold text-center mb-15"
          delay={100}
          duration={0.6}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
        />
        <LogosMarquee />
      </div>
      <div id="gasreg" className="relative z-20 mt-6 pb-15">
        <GasRegSection />
      </div>
      <div id="video" className="relative z-20 ">
      <div className='flex flex-col justify-center align-center h-fit'>
                        <SplitText
          text="Watch What We Do"
          className="text-2xl sm:text-5xl md:text-2xl lg:text-5xl font-bold text-center mb-15"
          delay={100}
          duration={0.6}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
        />
        <VideoSection
          videoSrc="https://gasreg.org/wp-content/uploads/2025/01/GASREG.mp4"
          posterSrc="/gerss.webp?v=1"
        />
      </div>
      </div>
      <div id="numbers-speaks" className="relative z-20 ">
        <NumbersSpeaks />
      </div>
      <div id="gallery" className="relative z-20 mt-6 pb-15">
        <GallerySection />
      </div>
      <div id="why-choose-us" className="relative z-20 mt-6 pb-15">
        <WhyChooseUsSection />
      </div>

      <div id="location" className="relative z-20 mt-6 pb-15">
        <LocationSection />
      </div>
      <div id="contact-us" className="relative z-20 flex justify-center align-center">
        <WavyBackgroundDemo />
      </div>

      <BackToTop />

    </>
  );
}





