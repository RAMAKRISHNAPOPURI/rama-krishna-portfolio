import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CertificateModal } from './components/CertificateModal';

function App() {
  const [activeCert, setActiveCert] = useState<string | null>(null);

  const openCert = (id = 'aws-saa') => setActiveCert(id);
  const closeCert = () => setActiveCert(null);

  return (
    <>
      <Header onOpenCert={() => openCert()} />
      <main>
        <Hero onOpenCert={() => openCert()} />
        <Skills />
        <Experience />
        <Education onOpenCert={openCert} />
        <Contact />
      </main>
      <Footer />
      {activeCert && <CertificateModal certId={activeCert} onClose={closeCert} />}
    </>
  );
}

export default App;
