import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { AppSection } from "./components/AppSection";
import { Footer } from "./components/Footer";
import { macApps, windowsApps } from "./data/apps";

function App() {
  return (
    <div className="min-h-screen bg-paper">
      <div aria-hidden="true" className="grain" />
      <Header />
      <Hero />
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 px-6 py-16 md:grid-cols-2 md:gap-10">
        <AppSection
          id="mac"
          unit="unit 01"
          icon="🖥️"
          title="for your Mac"
          subtitle="little tools that live in your menu bar"
          apps={macApps}
          accent="red"
        />
        <AppSection
          id="windows"
          unit="unit 02"
          icon="🪟"
          title="for your Windows PC"
          subtitle="little tools that live in your taskbar"
          apps={windowsApps}
          accent="blue"
        />
      </div>
      <Footer />
    </div>
  );
}

export default App;
