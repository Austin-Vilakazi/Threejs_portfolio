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