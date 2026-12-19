import { BrowserRouter } from "react-router-dom";

import { About, Contact, Experience, Hero, Navbar, Tech } from "./components";

const App = () => {
  return (
    <BrowserRouter>
      <div className='relative z-0 bg-primary overflow-x-clip'>
        <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
          <Navbar />
          <Hero />
        </div>
        <About />
        <section id="citadel" aria-labelledby="citadel-title" className="mx-auto max-w-7xl px-6 py-12 sm:px-16">
          <p className="text-sm uppercase tracking-widest text-[#83ffd1]">AWS security lab · Simulation</p>
          <h2 id="citadel-title" className="mt-3 text-4xl font-bold text-white sm:text-6xl">Citadel</h2>
          <p className="mt-4 max-w-2xl text-[17px] leading-7 text-secondary">
            What happens when an S3 public access setting is switched off?
            Follow four scans and one repair in a 3D replay, then inspect each AWS service
            to see how the change was detected and verified.
          </p>
          <a className="mt-6 inline-block border-b border-[#83ffd1] pb-1 font-semibold text-[#83ffd1] hover:text-white" href="/citadel">
            Open the 3D simulation <span aria-hidden="true">↗</span>
          </a>
        </section>
        <Experience />
        <Tech />

        <div className='relative z-0'>
          <Contact />
          <footer className="text-secondary border-t border-white/10 py-6 text-xs text-center leading-6 px-5">
            3D models · <a className="underline" href="/desktop_pc/license.txt">Gaming Desktop PC by Yolala1232</a>
            {" · "}<a className="underline" href="/planet/license.txt">Stylized planet by cmzw</a> · CC BY 4.0
          </footer>

        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
