import { authorInfo } from '../data';

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden bg-deep-space">
      <div className="absolute top-0 right-0 w-96 h-96 bg-electric-blue/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-rocket-orange/5 rounded-full blur-3xl"></div>
      
      {/* Floating science icons */}
      <div className="absolute top-20 left-20 text-4xl opacity-10 animate-float">🧪</div>
      <div className="absolute bottom-20 right-20 text-3xl opacity-10 animate-float" style={{ animationDelay: '1s' }}>🔭</div>
      
      <div className="relative w-full max-w-4xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 reveal">
          <span className="text-solar-yellow text-sm uppercase tracking-[0.2em] font-bold">Children's Science Author</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mt-4">About the Author</h2>
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-electric-blue/60"></span>
            <span className="text-2xl animate-float">🔬</span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-rocket-orange/60"></span>
          </div>
        </div>

        <div className="space-y-8 reveal" style={{ transitionDelay: '200ms' }}>
          <div className="text-center mb-8">
            <h3 className="font-display text-3xl md:text-4xl text-white">Michael Brumage</h3>
            <p className="text-solar-yellow text-sm uppercase tracking-[0.15em] font-bold mt-1">Educator • Storyteller • Science Advocate</p>
            <div className="w-20 h-0.5 bg-gradient-to-r from-electric-blue via-solar-yellow to-rocket-orange rounded-full mt-3 mx-auto"></div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-electric-blue/10 rounded-3xl p-6 lg:p-8 shadow-xl card-hover">
            {[
              { title: 'Making Science Accessible', content: 'Michael Brumage is an educator and storyteller passionate about making science accessible to young minds. Through his beloved character Douggie, he creates adventures that transform complex scientific concepts into exciting discoveries.' },
              { title: 'Aligned with Education Standards', content: 'Drawing from his experience in education, Brumage understands that children learn best when engaged. His "Super Science Adventures" series aligns directly with fourth-grade Next Generation Science Standards.' },
              { title: 'Inspiring the Next Generation', content: 'Brumage believes that people love good stories, and teachers love good stories with a point. His work inspires the next generation of scientists, explorers, and dreamers through engaging narratives.' },
            ].map((section, index) => (
              <div key={index} className={`${index > 0 ? 'mt-4 pt-4 border-t border-electric-blue/10' : ''}`}>
                <h4 className="text-solar-yellow text-xs uppercase tracking-[0.15em] font-bold mb-2">{section.title}</h4>
                <p className="text-cloud-white/60 leading-relaxed text-sm lg:text-base">{section.content}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {authorInfo.highlights.map((item, index) => (
              <div key={index} className="flex items-center gap-2 p-3 bg-white/5 border border-electric-blue/10 rounded-2xl card-hover">
                <span className="text-lg">⭐</span>
                <span className="text-cloud-white/70 text-xs font-bold">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <span className="text-2xl">🚀</span>
            <p className="text-solar-yellow font-display text-lg">— Michael Brumage</p>
            <span className="text-2xl">🚀</span>
          </div>
        </div>
      </div>
    </section>
  );
}