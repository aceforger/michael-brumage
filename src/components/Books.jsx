import { useState } from 'react';
import { bookInfo } from '../data';

export default function Books() {
  const [selectedBook, setSelectedBook] = useState(null);

  return (
    <section id="books" className="relative py-24 lg:py-32 overflow-hidden bg-cosmic-navy">
      <div className="absolute top-20 left-20 w-48 h-48 bg-electric-blue/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-64 h-64 bg-solar-yellow/5 rounded-full blur-3xl"></div>

      <div className="relative w-full max-w-6xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 reveal">
          <span className="text-solar-yellow text-sm uppercase tracking-[0.2em] font-bold">Featured Book</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mt-4">{bookInfo.title}</h2>
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-electric-blue/60"></span>
            <span className="text-2xl animate-float">📖</span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-rocket-orange/60"></span>
          </div>
        </div>

        {/* Book Card */}
        <div className="max-w-sm mx-auto reveal">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-electric-blue/10 card-hover h-full flex flex-col">
            
            {/* Book Cover Image */}
            <div className="relative overflow-hidden flex items-center justify-center p-6 bg-gradient-to-b from-aqua-blue/10 to-white">
              <img 
                src={bookInfo.coverImage} 
                alt={bookInfo.title} 
                className="w-48 h-64 object-contain hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<div class="text-8xl">📚</div>';
                }}
              />
            </div>

            {/* Book Info */}
            <div className="p-6 flex-1 flex flex-col text-center">
              <span className="px-3 py-1 bg-electric-blue/10 text-electric-blue text-[10px] uppercase tracking-[0.15em] font-bold rounded-full mx-auto">
                {bookInfo.genre}
              </span>
              
              <h3 className="font-display text-lg text-cosmic-navy mt-3 mb-1">{bookInfo.title}</h3>
              
              <p className="text-text-light text-xs mb-3">{bookInfo.availability}</p>
              
              <p className="text-text-light/60 text-xs leading-relaxed mb-4 flex-1 line-clamp-3">
                {bookInfo.description}
              </p>

              {/* Themes */}
              <div className="flex flex-wrap justify-center gap-1.5 mb-4">
                {bookInfo.themes.slice(0, 2).map((theme, i) => (
                  <span key={i} className="px-2 py-1 bg-aqua-blue/5 text-cosmic-navy text-[9px] uppercase tracking-wider font-bold rounded-full">
                    {theme}
                  </span>
                ))}
                {bookInfo.themes.length > 2 && (
                  <span className="px-2 py-1 bg-aqua-blue/5 text-text-light/50 text-[9px] uppercase tracking-wider font-bold rounded-full">
                    +{bookInfo.themes.length - 2}
                  </span>
                )}
              </div>

              {/* View Details Button */}
              <button 
                onClick={() => setSelectedBook(bookInfo)}
                className="w-full py-3 border-2 border-rocket-orange/30 text-rocket-orange font-bold text-xs uppercase tracking-[0.15em] rounded-full hover:bg-rocket-orange hover:text-white transition-all duration-300"
              >
                View Details
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Book Detail Modal */}
      {selectedBook && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cosmic-navy/80 backdrop-blur-sm"
          onClick={() => setSelectedBook(null)}
        >
          <div 
            className="bg-white max-w-5xl w-full max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-electric-blue/10 sticky top-0 bg-white z-10 rounded-t-3xl">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-electric-blue/10 text-electric-blue text-[10px] uppercase tracking-[0.15em] font-bold rounded-full">
                  {selectedBook.genre}
                </span>
                <span className="text-text-light/30 text-sm">|</span>
                <span className="text-text-light/50 text-xs uppercase tracking-wider">{selectedBook.availability}</span>
              </div>
              <button 
                onClick={() => setSelectedBook(null)}
                className="text-text-light/40 hover:text-rocket-orange transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-10">
              <div className="grid md:grid-cols-5 gap-10">
                
                {/* Left - Book Cover */}
                <div className="md:col-span-2">
                  <div className="bg-aqua-blue/5 rounded-2xl border border-electric-blue/10 flex items-center justify-center p-6">
                    <img 
                      src={selectedBook.coverImage} 
                      alt={selectedBook.title} 
                      className="w-full h-auto max-h-[400px] object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = '<div class="text-9xl">📚</div>';
                      }}
                    />
                  </div>
                </div>

                {/* Right - Book Details */}
                <div className="md:col-span-3 flex flex-col justify-center space-y-6">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-display text-cosmic-navy mb-2 tracking-tight">
                      {selectedBook.title}
                    </h2>
                    <p className="text-electric-blue text-sm font-bold">{selectedBook.subtitle}</p>
                    <div className="w-16 h-0.5 bg-gradient-to-r from-electric-blue via-solar-yellow to-rocket-orange rounded-full mt-3"></div>
                  </div>

                  <p className="text-solar-yellow text-sm italic font-bold">
                    "{selectedBook.quote}"
                  </p>

                  <p className="text-text-light leading-relaxed">
                    {selectedBook.fullDescription}
                  </p>

                  {/* Themes */}
                  <div className="flex flex-wrap gap-2">
                    {selectedBook.themes.map((theme, i) => (
                      <span key={i} className="px-3 py-1.5 bg-aqua-blue/5 text-cosmic-navy text-[10px] uppercase tracking-wider font-bold rounded-full border border-electric-blue/10">
                        {theme}
                      </span>
                    ))}
                  </div>

                  {/* Purchase Links - Only in Modal */}
                  <div className="pt-4 space-y-3">
                    {selectedBook.purchaseLinks && selectedBook.purchaseLinks.length > 0 ? (
                      <>
                        <p className="text-rocket-orange text-xs uppercase tracking-[0.15em] font-bold">Available at:</p>
                        <div className="flex flex-wrap gap-3">
                          {selectedBook.purchaseLinks.map((link, i) => (
                            <a
                              key={i}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-6 py-3 bg-rocket-orange text-white font-bold rounded-full hover:bg-solar-yellow hover:text-cosmic-navy transition-all duration-300 shadow-lg hover:shadow-rocket-orange/20 text-sm"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"/>
                              </svg>
                              {link.name}
                            </a>
                          ))}
                        </div>
                      </>
                    ) : (
                      <div className="inline-flex items-center gap-2 px-6 py-3 bg-aqua-blue/5 text-text-light/60 font-bold rounded-full text-sm">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        Coming Soon
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}