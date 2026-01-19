
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Modal from './components/Modal';

const App: React.FC = () => {
  const [modalState, setModalState] = useState<{ isOpen: boolean; type: 'pdf' | 'image'; src: string; title: string }>({
    isOpen: false,
    type: 'pdf',
    src: '',
    title: ''
  });

  const openModal = (type: 'pdf' | 'image', src: string, title: string) => {
    setModalState({ isOpen: true, type, src, title });
  };

  const closeModal = () => {
    setModalState({ ...modalState, isOpen: false });
  };

  return (
    <main className="relative overflow-x-hidden">
      <Navbar />

      {/* 1. HERO SECTION - Vibrant & Bold */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center bg-neutral-900 pt-20 px-6 overflow-hidden scroll-mt-0">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
            alt="Fashion Editorial" 
            className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-red-600/30 to-purple-900/40 mix-blend-overlay"></div>
        </div>
        <div className="container mx-auto text-center relative z-10 max-w-4xl">
          <span className="text-xs uppercase tracking-[0.4em] mb-6 block text-white/80 animate-fade-in font-semibold">Fashion Stylist & Creator</span>
          <h1 className="text-5xl md:text-8xl font-serif mb-8 leading-tight tracking-tight text-white drop-shadow-2xl">
            I Style Stories, <br />
            <span className="italic text-red-400">Not Just Outfits.</span>
          </h1>
          <p className="text-lg md:text-xl font-medium mb-4 text-white drop-shadow-md">
            Fashion stylist & content creator crafting elevated, modern looks for brands, campaigns, and real people.
          </p>
          <p className="text-white/80 max-w-xl mx-auto mb-10 leading-relaxed drop-shadow-sm">
            I am a fashion stylist specializing in contemporary, luxury, and statement styling.
            From brand shoots to personal styling, I create looks that feel confident, intentional, and unforgettable.
          </p>
          <button 
            onClick={() => openModal('pdf', '/my-work.pdf', 'MY WORK')}
            className="px-10 py-4 bg-red-600 text-white text-xs uppercase tracking-widest hover:bg-white hover:text-red-600 transition-all transform hover:-translate-y-1 shadow-2xl font-bold"
          >
            View My Work
          </button>
        </div>
      </section>

      {/* 2. ABOUT ME - Sophisticated & Soft */}
      <section id="about" className="section-padding relative bg-white border-y border-neutral-100 overflow-hidden scroll-mt-20">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-red-50/50 -z-10 skew-x-12"></div>
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12 relative z-10">
          <div className="md:w-1/2 relative group">
            <div className="absolute -inset-4 bg-red-500/10 rounded-xl blur-2xl group-hover:bg-red-500/20 transition-all"></div>
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800" 
              alt="About Portrait" 
              className="w-full h-auto rounded-lg shadow-2xl relative z-10" 
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-serif mb-8 flex items-center gap-4 text-neutral-900">
              About Me
              <div className="h-[2px] w-20 bg-red-600"></div>
            </h2>
            <div className="space-y-6 text-neutral-700 leading-relaxed text-lg">
              <p className="font-medium text-xl border-l-4 border-red-600 pl-6 italic">
                "Styling, for me, is more than clothing — it’s about mood, identity, and presence."
              </p>
              <p>
                "I work with brands, creators, and individuals to build looks that align with their vision while standing out effortlessly."
              </p>
              <p>
                "With a strong eye for detail and trends, I focus on clean silhouettes, bold elements, and storytelling through fashion. My work blends creativity with practicality, ensuring every look feels wearable yet impactful."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES - Dynamic & Colorful */}
      <section id="services" className="section-padding relative bg-neutral-900 overflow-hidden scroll-mt-20">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=2000" alt="texture" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-3xl md:text-4xl font-serif mb-16 text-center text-white">My Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Fashion Styling', desc: 'Concept-based styling for shoots, campaigns, events, and special occasions.', color: 'bg-red-600' },
              { title: 'Brand & Campaign Styling', desc: 'Visual styling for fashion brands, lookbooks, and promotional content.', color: 'bg-orange-500' },
              { title: 'Personal Styling', desc: 'Curated outfits based on body type, personality, and occasion.', color: 'bg-purple-600' },
              { title: 'Content Styling', desc: 'Styling for reels, photoshoots, and social media collaborations.', color: 'bg-blue-600' }
            ].map((service, i) => (
              <div key={i} className="p-8 bg-white/5 backdrop-blur-lg border border-white/10 hover:bg-white transition-all duration-500 group">
                <div className={`w-12 h-1 mb-6 ${service.color}`}></div>
                <h3 className="text-xl font-serif font-bold mb-4 text-white group-hover:text-black transition-colors">{service.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed group-hover:text-neutral-600 transition-colors">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PORTFOLIO - Clean but Radiant */}
      <section id="portfolio" className="section-padding bg-white relative scroll-mt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-red-50/30 to-white -z-10"></div>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-4 text-neutral-900">Selected Work</h2>
            <p className="text-red-600 font-medium italic">"A glimpse into my styling journey — where fashion meets vision."</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[41, 42, 43, 44, 45, 46].map((n) => (
              <div 
                key={n} 
                className="group relative overflow-hidden cursor-pointer aspect-[3/4] shadow-lg rounded-sm"
                onClick={() => openModal('image', `https://picsum.photos/1000/1500?random=${n}`, `Editorial Shot ${n}`)}
              >
                <img 
                  src={`https://picsum.photos/1000/1500?random=${n}`} 
                  alt={`Portfolio ${n}`} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center p-8">
                  <span className="text-white text-xs uppercase tracking-widest border border-white px-6 py-3 font-bold bg-white/10 backdrop-blur-sm">View Shoot</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROJECTS & PRACTICE WORK - High Drama */}
      <section id="projects" className="section-padding relative bg-neutral-900 text-white scroll-mt-20">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1539109132382-381bb3f1c2b3?auto=format&fit=crop&q=80&w=2000" alt="Project BG" className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-tr from-red-600/10 via-transparent to-purple-600/10"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-3xl md:text-4xl font-serif mb-8 border-l-4 border-red-600 pl-6">Projects & Practice Work</h2>
          <p className="max-w-3xl text-neutral-300 mb-16 leading-relaxed text-lg italic">
            "I have worked on styling projects as part of my academic journey, collaborating with peers to create concept-driven looks for assignments and portfolio development."
          </p>

          <div className="space-y-32">
            {/* Project 1 */}
            <div className="project-block p-10 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl">
              <div className="flex flex-col lg:flex-row gap-12 items-center">
                <div className="lg:w-1/2">
                  <span className="text-red-500 font-bold tracking-tighter text-6xl mb-4 block opacity-50">01</span>
                  <h3 className="text-3xl font-serif mb-4 text-[#ffd700]">Project 1: Phool Banne, Gulshan Gulshan</h3>
                  <p className="text-neutral-300 mb-8 leading-relaxed text-lg">
                    Inspired by the Bird of Paradise flower, this look translates floral beauty into wearable form. The dress reflects the flower’s bold colors and natural flow, styled with minimal accessories to keep the print as the focal point.
                  </p>
                  <button 
                    onClick={() => openModal('pdf', '/project1.pdf', 'Phool Banne Preview')}
                    className="group flex items-center gap-4 text-xs uppercase tracking-widest font-bold bg-red-600 text-white px-8 py-4 hover:bg-white hover:text-red-600 transition-all"
                  >
                    View Project PDF
                    <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </button>
                </div>
                <div className="lg:w-1/2 grid grid-cols-2 md:grid-cols-3 gap-3">
                  {[51, 52, 53, 54, 55, 56].map(n => (
                    <div key={n} className="overflow-hidden rounded-md cursor-pointer aspect-[3/4]" onClick={() => openModal('image', `https://picsum.photos/1000/1500?random=${n}`, 'Project 1 Detail')}>
                      <img src={`https://picsum.photos/600/800?random=${n}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-block p-10 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl">
              <div className="flex flex-col lg:flex-row-reverse gap-12 items-center">
                <div className="lg:w-1/2">
                  <span className="text-blue-500 font-bold tracking-tighter text-6xl mb-4 block opacity-50 text-right">02</span>
                  <h3 className="text-3xl font-serif mb-4 text-blue-400">Project 2: Emily in Paris</h3>
                  <p className="text-neutral-300 mb-8 leading-relaxed text-lg">
                    This group styling project draws inspiration from the bold and playful fashion of Emily in Paris. My look centers around a dramatic red bow top as the statement piece, styled with metallic shorts.
                  </p>
                  <button 
                    onClick={() => openModal('pdf', '/project2.pdf', 'Emily in Paris Preview')}
                    className="group flex items-center gap-4 text-xs uppercase tracking-widest font-bold bg-blue-600 text-white px-8 py-4 hover:bg-white hover:text-blue-600 transition-all"
                  >
                    View Project PDF
                    <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </button>
                </div>
                <div className="lg:w-1/2 grid grid-cols-2 md:grid-cols-3 gap-3">
                   {[61, 62, 63, 64, 65, 66].map(n => (
                    <div key={n} className="overflow-hidden rounded-md cursor-pointer aspect-[3/4]" onClick={() => openModal('image', `https://picsum.photos/1000/1500?random=${n}`, 'Project 2 Detail')}>
                      <img src={`https://picsum.photos/600/800?random=${n}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="project-block">
               <div className="flex items-center gap-6 mb-12">
                 <h3 className="text-3xl font-serif text-purple-400">Project 3: Carine Roitfeld Inspired</h3>
                 <div className="h-1 flex-1 bg-gradient-to-r from-purple-600 to-transparent"></div>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { title: "Effortless Look", desc: "White top + sequin mini skirt + denim jacket. Relaxed sensuality.", img: 71, color: "text-red-400" },
                    { title: "Power Look", desc: "Black leather co-ord + high boots. Bold femininity.", img: 72, color: "text-blue-400" },
                    { title: "Authority Look", desc: "Satin blouse + high-slit pencil skirt. Modern feminine authority.", img: 73, color: "text-purple-400" }
                  ].map((look, i) => (
                    <div key={i} className="group bg-white/5 p-6 rounded-xl hover:bg-white/10 transition-all border border-transparent hover:border-white/20">
                      <div className="aspect-[3/4] overflow-hidden rounded-lg mb-6 shadow-2xl">
                        <img 
                          src={`https://picsum.photos/800/1200?random=${look.img}`} 
                          alt={look.title} 
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                        />
                      </div>
                      <h4 className={`text-xl font-serif mb-3 ${look.color}`}>{look.title}</h4>
                      <p className="text-sm text-neutral-400 leading-relaxed italic">{look.desc}</p>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY WORK WITH ME - Warm & Confident */}
      <section id="why-me" className="section-padding relative overflow-hidden bg-white scroll-mt-20">
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-neutral-900 to-transparent opacity-5"></div>
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 text-[12rem] font-serif text-red-600/5 select-none leading-none">ID.</div>
              <h2 className="text-4xl md:text-5xl font-serif mb-12 text-neutral-900 relative z-10">Why Work With Me</h2>
              <div className="grid grid-cols-1 gap-10 relative z-10">
                {[
                  { text: "Strong understanding of trends and aesthetics", color: "bg-red-500" },
                  { text: "Detail-oriented styling approach", color: "bg-orange-500" },
                  { text: "Experience with luxury and contemporary brands", color: "bg-purple-500" },
                  { text: "Reliable, creative, and brand-focused", color: "bg-blue-500" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-6 group">
                    <div className={`w-14 h-14 rounded-full ${item.color} flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition-transform`}>
                      {i + 1}
                    </div>
                    <span className="text-xl font-medium text-neutral-800 border-b-2 border-transparent group-hover:border-red-600 transition-all">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-red-600/20 to-transparent blur-3xl rounded-full"></div>
              <img 
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=1000" 
                alt="Studio" 
                className="w-full h-auto rounded-2xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] relative z-10" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONTACT - Elegant & Minimal */}
      <section id="contact" className="section-padding relative bg-neutral-900 text-white overflow-hidden scroll-mt-20">
        <div className="absolute inset-0 opacity-10 grayscale">
           <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecee?auto=format&fit=crop&q=80&w=2000" alt="bg" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-serif mb-6 text-center text-red-600">Let’s Work Together</h2>
            <p className="text-neutral-400 text-center mb-20 text-xl font-light">For collaborations, brand styling, or personal styling inquiries, feel free to reach out.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
              <div className="space-y-16">
                <div className="group cursor-pointer">
                  <h4 className="text-xs uppercase tracking-[0.3em] text-red-500 mb-6 font-bold">Inquiries</h4>
                  <p className="text-3xl md:text-4xl font-serif border-b border-white/20 pb-4 group-hover:border-red-600 transition-all">your@email.com</p>
                </div>
                <div className="group cursor-pointer">
                  <h4 className="text-xs uppercase tracking-[0.3em] text-red-500 mb-6 font-bold">Social Presence</h4>
                  <p className="text-3xl md:text-4xl font-serif border-b border-white/20 pb-4 group-hover:border-red-600 transition-all">@yourhandle</p>
                </div>
                <div className="pt-10">
                  <p className="text-sm uppercase tracking-widest text-neutral-500">Based In</p>
                  <p className="text-2xl font-serif italic mt-2 text-white/80">Paris • Milan • Mumbai</p>
                </div>
              </div>
              
              <div className="bg-white/5 p-10 backdrop-blur-md rounded-3xl border border-white/10 shadow-2xl">
                <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <input type="text" placeholder="FULL NAME" className="w-full bg-transparent border-b border-neutral-700 py-4 outline-none focus:border-red-600 transition-colors uppercase text-sm tracking-widest font-bold" />
                  </div>
                  <div>
                    <input type="email" placeholder="EMAIL ADDRESS" className="w-full bg-transparent border-b border-neutral-700 py-4 outline-none focus:border-red-600 transition-colors uppercase text-sm tracking-widest font-bold" />
                  </div>
                  <div>
                    <textarea rows={4} placeholder="HOW CAN I HELP?" className="w-full bg-transparent border-b border-neutral-700 py-4 outline-none focus:border-red-600 transition-colors uppercase text-sm tracking-widest font-bold resize-none" />
                  </div>
                  <button className="w-full bg-red-600 text-white text-xs uppercase tracking-[0.3em] py-6 hover:bg-white hover:text-red-600 transition-all font-black shadow-xl">
                    Send Inquiry
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="py-12 bg-white border-t border-neutral-100">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
             <span className="text-3xl font-serif font-bold">ID.</span>
             <div className="h-8 w-[1px] bg-neutral-200"></div>
             <p className="text-sm font-serif italic">Styling Stories Since 2020</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-xs text-neutral-500 uppercase tracking-widest font-bold mb-2">Fashion Stylist & Content Creator</p>
            <p className="text-[10px] text-neutral-400 uppercase tracking-[0.2em]">© 2026 Ishani Duggal. All rights reserved</p>
          </div>
        </div>
      </footer>

      {/* GLOBAL MODAL */}
      <Modal 
        isOpen={modalState.isOpen} 
        onClose={closeModal} 
        type={modalState.type} 
        src={modalState.src} 
        title={modalState.title} 
      />
    </main>
  );
};

export default App;
