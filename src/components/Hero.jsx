import { authorInfo, bookInfo } from '../data';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #142850 0%, #3A86FF 50%, #4CC9F0 100%)' }}>
      
      {/* Animated stars background */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'radial-gradient(circle, #FFD60A 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }}></div>

      {/* Floating elements */}
      <div className="absolute top-20 left-10 text-6xl opacity-20 animate-float">🔬</div>
      <div className="absolute top-40 right-20 text-5xl opacity-20 animate-float" style={{ animationDelay: '1s' }}>🧪</div>
      <div className="absolute bottom-20 left-20 text-4xl opacity-20 animate-float" style={{ animationDelay: '2s' }}>🔭</div>
      <div className="absolute bottom-40 right-10 text-6xl opacity-20 animate-float" style={{ animationDelay: '0.5s' }}>⚛️</div>

      {/* Orbiting planet */}
      <div className="absolute top-1/4 right-1/4 w-40 h-40 hidden lg:block">
        <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-solar-yellow/40 rounded-full animate-starTwinkle shadow-lg shadow-solar-yellow/20"></div>
      </div>

      {/* Rocket */}
      <div className="absolute bottom-10 right-20 text-5xl animate-rocketLaunch hidden lg:block">🚀</div>

      {/* Glow orbs */}
      <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-electric-blue/20 rounded-full blur-3xl animate-pulseSoft"></div>
      <div className="absolute bottom-1/3 right-1/3 w-56 h-56 bg-rocket-orange/10 rounded-full blur-3xl animate-pulseSoft" style={{ animationDelay: '1.5s' }}></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left - Content */}
          <div className="order-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full mb-8 animate-fadeIn">
              <span className="text-xl">📚</span>
              <span className="text-white text-sm uppercase tracking-[0.15em] font-bold">{bookInfo.genre}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-fadeInUp">
              <span className="text-white">Michael </span>
              <span className="text-solar-yellow">Brumage</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/90 font-semibold max-w-lg mx-auto lg:mx-0 mb-4 animate-fadeInUp" style={{ animationDelay: '200ms' }}>
              "{authorInfo.tagline}"
            </p>

            <p className="text-white/70 max-w-md mx-auto lg:mx-0 text-base leading-relaxed mb-10 animate-fadeInUp" style={{ animationDelay: '400ms' }}>
              {authorInfo.shortBio}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center animate-fadeInUp" style={{ animationDelay: '600ms' }}>
              <a href="#books" className="group w-full sm:w-auto px-8 py-4 bg-rocket-orange text-white font-bold rounded-full hover:bg-solar-yellow hover:text-cosmic-navy transition-all duration-300 shadow-xl hover:shadow-rocket-orange/30 transform hover:-translate-y-1">
                Explore the Book
              </a>
              <a href="#about" className="w-full sm:w-auto px-8 py-4 border-2 border-white/60 text-white font-bold rounded-full hover:bg-white hover:text-cosmic-navy transition-all duration-300">
                About the Author
              </a>
            </div>
          </div>

          {/* Right - Profile Card with Larger Logo */}
          <div className="order-2 flex justify-center lg:justify-end animate-fadeInUp" style={{ animationDelay: '300ms' }}>
            <div className="relative group">
              <div className="absolute -inset-6 bg-gradient-to-br from-electric-blue/30 to-rocket-orange/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-70 transition-all duration-700"></div>
              
              <div className="relative w-72 h-80 sm:w-80 sm:h-96 md:w-88 md:h-[28rem] lg:w-96 lg:h-[30rem] bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border-2 border-aqua-blue/30 transform transition-all duration-700 group-hover:scale-105">
                
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center relative bg-gradient-to-b from-white to-aqua-blue/5">
                  <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-electric-blue via-solar-yellow to-rocket-orange"></div>
                  
                  {/* Larger Logo */}
                  <div className="relative mb-6">
                    <div className="text-8xl">
                      <img 
                        src="/michael.png" 
                        alt="Michael Brumage Logo" 
                        className="w-32 h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 object-contain mx-auto transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.parentElement.innerHTML = '<span class="text-8xl">🔬</span>';
                        }}
                      />
                    </div>
                    <div className="absolute -top-2 -right-2 text-2xl animate-starTwinkle">⭐</div>
                  </div>
                  
                  
                  <span className="text-text-light text-sm uppercase tracking-[0.2em] font-bold">Michael Brumage</span>
                  <div className="mt-4 w-16 h-1 bg-gradient-to-r from-electric-blue via-solar-yellow to-rocket-orange rounded-full group-hover:w-24 transition-all duration-700"></div>
                  <span className="text-text-light/50 text-xs mt-4 uppercase tracking-wider font-bold">Children's Science Author</span>
                </div>
                
                <div className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-electric-blue/20 group-hover:border-solar-yellow/60 transition-all duration-500 rounded-tl-xl"></div>
                <div className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-electric-blue/20 group-hover:border-solar-yellow/60 transition-all duration-500 rounded-tr-xl"></div>
                <div className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-electric-blue/20 group-hover:border-solar-yellow/60 transition-all duration-500 rounded-bl-xl"></div>
                <div className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-electric-blue/20 group-hover:border-solar-yellow/60 transition-all duration-500 rounded-br-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}