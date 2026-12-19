import { useRef } from "react";
import { BrowserRouter } from "react-router-dom";

import { About, Contact, Experience, Hero, Navbar, Tech } from "./components";

function Citadel() {
  const diagram = useRef(null);
  return (
    <section id="citadel" aria-labelledby="citadel-title"
      className="mx-auto flex w-[90%] max-w-[1440px] scroll-mt-20 flex-col items-center justify-center gap-9 py-24 lg:min-h-[calc(100vh-115px)] lg:flex-row lg:gap-[3%]">
      <div className="w-full shrink-0 lg:w-[33%]">
        <p className="text-[13px] font-medium uppercase tracking-[2px] text-[#b7a1fc]">Featured project &nbsp; / &nbsp; AWS security</p>
        <h2 id="citadel-title" className="mt-[18px] mb-[21px] text-[clamp(54px,5.3vw,90px)] font-black leading-[1.14] text-white">Citadel</h2>
        <div className="space-y-4 text-[clamp(15px,1.18vw,19px)] leading-[1.75] text-[#c4c1d7]">
          <p>How do you know an automated repair worked?</p>
          <p>I built a Python function that detects a change to an S3 public access setting, restores it and reads it back. The next scan confirms that no further repair is needed.</p>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-6 text-[15px] font-medium text-white">
          <a className="inline-flex items-center gap-2 rounded-full bg-violet-700 px-[22px] py-[14px] hover:bg-violet-600" href="/citadel" target="_blank" rel="noopener">
            Open full demo
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 13 13 3M4 3h9v9"/></svg>
          </a>
          <button className="hover:text-violet-300" onClick={() => diagram.current.showModal()}>View architecture</button>
        </div>
      </div>
      <figure className="relative w-full lg:w-[64%]">
        <iframe className="block aspect-video min-h-[325px] w-full rounded-[10px] border-0 shadow-[0_0_80px_#30206544] ring-1 ring-white/10"
          title="Citadel interactive simulation" loading="lazy" src="/citadel.html" />
        <figcaption className="mt-4 text-[13px] text-secondary lg:absolute">Local simulation &nbsp; · &nbsp; Replay the incident, then select Amazon S3 to inspect all four scans.</figcaption>
      </figure>
      <dialog ref={diagram} aria-label="Citadel architecture" className="m-auto w-[min(92vw,150vh)] bg-[#091520] p-0 text-white backdrop:bg-black/90">
        <button className="absolute right-3 top-1 px-2 text-2xl" aria-label="Close diagram" onClick={() => diagram.current.close()}>×</button>
        <img className="w-full" alt="EventBridge invokes Lambda to check S3, record scan history in DynamoDB and log to CloudWatch" src={architecture} />
      </dialog>
    </section>
  );
}

const App = () => {
  return (
    <BrowserRouter>
      <div className='relative z-0 bg-primary overflow-x-clip'>
        <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
          <Navbar />
          <Hero />
        </div>
        <About />
        <Citadel />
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

const architecture = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="-192 0 1984 1116"><title>Citadel Guard architecture by Austin Vilakazi</title><defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#172735"/></pattern><marker id="arrow" orient="auto" markerWidth="8" markerHeight="8" refX="7" refY="4"><path d="M0 0L8 4 0 8Z" fill="#86ebca"/></marker></defs><rect x="-192" width="100%" height="100%" fill="#0c1722"/><rect x="-192" width="100%" height="100%" fill="url(#grid)"/><text x="68" y="80" font-family="Arial, sans-serif" font-size="23" font-weight="700" text-anchor="start" fill="#86ebca">C I T A D E L    /    AWS SECURITY LAB</text><text x="1530" y="80" font-family="Arial, sans-serif" font-size="22" font-weight="400" text-anchor="end" fill="#adc0d0">AUSTIN VILAKAZI</text><text x="65" y="165" font-family="Arial, sans-serif" font-size="60" font-weight="700" text-anchor="start" fill="#f0f4fa">How Guard verifies an S3 repair</text><text x="68" y="216" font-family="Arial, sans-serif" font-size="27" font-weight="400" text-anchor="start" fill="#adc0d0">Terraform design  ·  Tested with emulated services  ·  No live AWS deployment</text><g transform="translate(233,492)" stroke="#bca3ff" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"><circle r="40"/><path d="M0 -26V0L18 10 M-29 -32L-38 -24 M29 -32L38 -24"/></g><text x="233" y="574" font-family="Arial, sans-serif" font-size="32" font-weight="700" text-anchor="middle" fill="#f0f4fa">EventBridge</text><text x="233" y="610" font-family="Arial, sans-serif" font-size="23" font-weight="400" text-anchor="middle" fill="#adc0d0">Hourly schedule</text><path d="M302 492H648" stroke="#86ebca" stroke-width="2.8" fill="none" marker-end="url(#arrow)"/><text x="475" y="470" font-family="Arial, sans-serif" font-size="23" font-weight="400" text-anchor="middle" fill="#86ebca">Invoke</text><g transform="translate(716,492)" stroke="#ffac53" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M-28 -41H-6L28 28H42V41H19L-4 -3L-27 41H-43L-12 -18L-17 -28H-28Z"/></g><text x="716" y="574" font-family="Arial, sans-serif" font-size="32" font-weight="700" text-anchor="middle" fill="#f0f4fa">Lambda</text><text x="716" y="610" font-family="Arial, sans-serif" font-size="23" font-weight="400" text-anchor="middle" fill="#adc0d0">Guard · Python</text><g transform="translate(1314,333)" stroke="#74daad" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"><ellipse rx="43" ry="14" cy="-30"/><path d="M-43 -30L-33 32Q0 52 33 32L43 -30 M-29 -1Q0 12 29 -1"/></g><text x="1314" y="415" font-family="Arial, sans-serif" font-size="32" font-weight="700" text-anchor="middle" fill="#f0f4fa">Amazon S3</text><text x="1314" y="451" font-family="Arial, sans-serif" font-size="23" font-weight="400" text-anchor="middle" fill="#adc0d0">One dedicated bucket</text><path d="M716 425V316H1235" stroke="#86ebca" stroke-width="2.8" fill="none" marker-end="url(#arrow)"/><text x="966" y="296" font-family="Arial, sans-serif" font-size="23" font-weight="400" text-anchor="middle" fill="#86ebca">Read four public access controls</text><path d="M774 460H837V384H1235" stroke="#86ebca" stroke-width="2.8" fill="none" stroke-dasharray="9 8" marker-end="url(#arrow)"/><text x="1037" y="364" font-family="Arial, sans-serif" font-size="23" font-weight="400" text-anchor="middle" fill="#86ebca">Repair, then read again</text><g transform="translate(1314,643)" stroke="#71bafa" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"><ellipse rx="42" ry="14" cy="-30"/><path d="M-42 -30V28C-42 48 42 48 42 28V-30M-42 -11C-42 9 42 9 42 -11M-42 9C-42 29 42 29 42 9"/></g><text x="1314" y="725" font-family="Arial, sans-serif" font-size="32" font-weight="700" text-anchor="middle" fill="#f0f4fa">DynamoDB</text><text x="1314" y="761" font-family="Arial, sans-serif" font-size="23" font-weight="400" text-anchor="middle" fill="#adc0d0">Scan history · 7-day TTL</text><path d="M782 513H890V643H1235" stroke="#86ebca" stroke-width="2.8" fill="none" marker-end="url(#arrow)"/><text x="1063" y="622" font-family="Arial, sans-serif" font-size="23" font-weight="400" text-anchor="middle" fill="#86ebca">Store scan result</text><g transform="translate(716,760)" stroke="#e28eba" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M-47 -32H47V30H-47Z M-34 8L-17 -7L0 5L15 -16L32 1 M0 31V44M-15 44H15"/></g><text x="716" y="842" font-family="Arial, sans-serif" font-size="32" font-weight="700" text-anchor="middle" fill="#f0f4fa">CloudWatch</text><text x="716" y="878" font-family="Arial, sans-serif" font-size="23" font-weight="400" text-anchor="middle" fill="#adc0d0">Logs · drift and error alarms</text><path d="M716 633V704" stroke="#86ebca" stroke-width="2.8" fill="none" marker-end="url(#arrow)"/><text x="742" y="676" font-family="Arial, sans-serif" font-size="22" font-weight="400" text-anchor="start" fill="#86ebca">Log status</text><text x="68" y="746" font-family="Arial, sans-serif" font-size="27" font-weight="700" text-anchor="start" fill="#f0f4fa">Repair is off by default.</text><text x="68" y="789" font-family="Arial, sans-serif" font-size="23" font-weight="400" text-anchor="start" fill="#adc0d0">The dashed path requires both</text><text x="68" y="823" font-family="Arial, sans-serif" font-size="23" font-weight="400" text-anchor="start" fill="#adc0d0">an explicit switch and IAM access.</text><path d="M68 930H1532" stroke="#466173" stroke-width="2.8" fill="none" /><text x="68" y="986" font-family="Arial, sans-serif" font-size="21" font-weight="700" text-anchor="start" fill="#86ebca">PUBLIC REPLAY</text><text x="68" y="1032" font-family="Arial, sans-serif" font-size="27" font-weight="400" text-anchor="start" fill="#f0f4fa">The Three.js simulation reads a recorded local run. It has no access to your AWS account.</text><text x="68" y="1076" font-family="Arial, sans-serif" font-size="22" font-weight="400" text-anchor="start" fill="#adc0d0">austin-vilakazi.pages.dev/citadel</text></svg>`);
