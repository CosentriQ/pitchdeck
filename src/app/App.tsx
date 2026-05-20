import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Printer, Menu, X } from 'lucide-react';
import Slide1 from './components/Slide1';
import Slide2 from './components/Slide2';
import Slide3 from './components/Slide3';
import Slide4 from './components/Slide4';
import Slide5 from './components/Slide5';
import Slide6 from './components/Slide6';
import Slide7 from './components/Slide7';
import Slide7b from './components/Slide7b';
import Slide8 from './components/Slide8';
import Slide9 from './components/Slide9';
import Slide10 from './components/Slide10';
import Slide11 from './components/Slide11';
import Slide12 from './components/Slide12';
import Slide13 from './components/Slide13';
import Slide14 from './components/Slide14';
import Slide15 from './components/Slide15';
import Slide16 from './components/Slide16';
import Slide17 from './components/Slide17';
import Slide18 from './components/Slide18';
import logoImage from '../imports/CosentriqIcon.png';

const slides = [
  Slide1, Slide2, Slide3, Slide4, Slide5, Slide6,
  Slide7, Slide7b, Slide8, Slide9, Slide10, Slide11, Slide12,
  Slide13, Slide14, Slide15, Slide16, Slide17, Slide18
];

const slideNames = [
  'Title', 'The Thesis', 'Infrastructure Gap', 'Failure Pattern', 'Existing Categories',
  'CosentriQ', 'Four Environments', 'Product Showcase', 'Cross-Environment Intelligence',
  'Operator Capacity', 'Scale Layer', 'CoTerminal Pro', 'Why Now', 'Market Opportunity',
  'Business Model', 'Competitive Landscape', 'Traction & Momentum', 'Founder', 'Close & Ask'
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && currentSlide < slides.length - 1) {
        setCurrentSlide(prev => prev + 1);
      } else if (e.key === 'ArrowLeft' && currentSlide > 0) {
        setCurrentSlide(prev => prev - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const handlePrint = () => {
    window.print();
  };

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div
      className="dark-cosentriq size-full"
      style={{ backgroundColor: 'var(--surface-page)' }}
    >
      {/* Screen view - single slide */}
      <div className="print:hidden size-full flex">
        {/* Left Sidebar */}
        <div
          className="transition-all duration-300 ease-in-out overflow-hidden border-r"
          style={{
            width: sidebarOpen ? '18rem' : '0',
            backgroundColor: 'var(--surface-card)',
            borderColor: 'var(--border-subtle)'
          }}
        >
          <div className="w-72 h-full flex flex-col">
            <div
              className="flex items-center justify-between px-4 py-6 border-b"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <span
                className="text-sm"
                style={{ color: 'var(--text-primary)', fontWeight: 500 }}
              >
                All Slides
              </span>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-1 rounded transition-colors hover:opacity-80"
                style={{ color: 'var(--text-muted)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {slides.map((SlideComponent, index) => (
                <div
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className="w-full text-left rounded-lg border-2 transition-all overflow-hidden cursor-pointer"
                  style={{
                    borderColor:
                      index === currentSlide
                        ? 'var(--accent-warning)'
                        : 'var(--border-subtle)'
                  }}
                >
                  <div
                    className="aspect-[16/10] p-4 overflow-hidden pointer-events-none"
                    style={{ backgroundColor: 'var(--surface-page)' }}
                  >
                    <div className="w-full h-full transform scale-[0.15] origin-top-left">
                      <div className="w-[600%] h-[600%]">
                        <SlideComponent />
                      </div>
                    </div>
                  </div>
                  <div
                    className="px-3 py-2 border-t"
                    style={{
                      backgroundColor: 'var(--surface-card)',
                      borderColor: 'var(--border-subtle)'
                    }}
                  >
                    <p
                      className="text-xs mb-0.5"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Slide {index + 1}
                    </p>
                    <p
                      className="text-sm truncate"
                      style={{ color: 'var(--text-primary)', fontWeight: 400 }}
                    >
                      {slideNames[index]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Toggle Button - Left Side */}
          {!sidebarOpen && (
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-lg transition-all z-10 hover:-translate-y-[calc(50%+1px)] hover:shadow-2xl"
              style={{
                backgroundColor: '#ffffff',
                color: '#000000',
                border: '1px solid #000000',
                boxShadow: '0 4px 10px rgba(0, 0, 0, 0.35), 0 2px 4px rgba(0, 0, 0, 0.25)'
              }}
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          {/* Top Navigation Bar */}
          <div className="flex items-center justify-between px-12 pt-8 pb-4">
            {/* Logo - Upper Left */}
            <div className="flex items-center gap-3">
              <img src={logoImage} alt="CosentriQ" className="w-10 h-10" />
              <span
                className="text-base tracking-wide"
                style={{ color: 'var(--text-primary)', fontWeight: 400 }}
              >
                CosentriQ
              </span>
            </div>

            {/* Print Button - Upper Right */}
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors hover:opacity-90"
              style={{
                backgroundColor: 'var(--surface-elevated)',
                color: 'var(--text-primary)'
              }}
            >
              <Printer className="w-4 h-4" />
              <span className="text-sm">Print PDF</span>
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center px-12">
            <CurrentSlideComponent />
          </div>

          <div className="flex items-center justify-between px-12 pb-8">
            <button
              onClick={() => setCurrentSlide(prev => Math.max(0, prev - 1))}
              disabled={currentSlide === 0}
              className="flex items-center gap-2 px-4 py-2 disabled:opacity-30 disabled:cursor-not-allowed transition-colors hover:opacity-80"
              style={{ color: 'var(--text-primary)' }}
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm">Previous</span>
            </button>

            <div className="flex items-center gap-6">
              <span
                className="text-xs tracking-wide"
                style={{ color: 'var(--text-muted)' }}
              >
                CosentriQ
              </span>
              <div className="flex items-center gap-2">
                <span
                  className="text-sm"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {currentSlide + 1} / {slides.length}
                </span>
                <div className="flex gap-1 ml-4">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className="h-1.5 rounded-full transition-all"
                      style={{
                        width: index === currentSlide ? '1.5rem' : '0.375rem',
                        backgroundColor:
                          index === currentSlide
                            ? 'var(--accent-positive)'
                            : 'var(--text-muted)'
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setCurrentSlide(prev => Math.min(slides.length - 1, prev + 1))}
              disabled={currentSlide === slides.length - 1}
              className="flex items-center gap-2 px-4 py-2 disabled:opacity-30 disabled:cursor-not-allowed transition-colors hover:opacity-80"
              style={{ color: 'var(--text-primary)' }}
            >
              <span className="text-sm">Next</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Print view - all slides */}
      <div className="hidden print:block">
        {slides.map((SlideComponent, index) => (
          <div key={index} className="slide-container relative">
            {/* Logo - Upper Left (Print) */}
            <div className="absolute top-8 left-12 flex items-center gap-2">
              <img src={logoImage} alt="CosentriQ" className="w-8 h-8" />
              <span
                className="text-sm tracking-wide"
                style={{ color: 'var(--text-primary)', fontWeight: 400 }}
              >
                CosentriQ
              </span>
            </div>

            <div className="w-full h-full flex items-center justify-center p-12">
              <SlideComponent />
            </div>
            <div className="absolute bottom-8 left-0 right-0 px-12">
              <div className="flex items-center justify-between">
                <span
                  className="text-xs tracking-wide"
                  style={{ color: 'var(--text-muted)' }}
                >
                  CosentriQ
                </span>
                <span
                  className="text-xs"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {index + 1}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}