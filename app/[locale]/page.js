import { setRequestLocale } from "next-intl/server";
import Navbar from "../components/navbar";
import Hero from "../components/hero";
import About from "../components/about";
import Projects from "../components/projects";
import Reviews from "../components/reviews";
import Contact from "../components/contact";
import Footer from "../components/footer";
import Services from "../components/services";
import CinematicIntro from "../components/cinematic-intro";

export default async function Home({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <CinematicIntro />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Services />
      <Reviews />
      <Contact />
      <Footer />
    </>
  );
}
