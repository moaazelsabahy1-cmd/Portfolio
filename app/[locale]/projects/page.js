import { setRequestLocale } from "next-intl/server";
import Navbar from "../../components/navbar";
import Services from "../../components/services";
import Projects from "../../components/projects";
import Footer from "../../components/footer";

export default async function ProjectsPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <Services />
      <Projects />
      <Footer />
    </>
  );
}
