import { setRequestLocale } from "next-intl/server";
import Navbar from "../../components/navbar";
import About from "../../components/about";
import Footer from "../../components/footer";

export default async function AboutPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <About />
      <Footer />
    </>
  );
}
