import { setRequestLocale } from "next-intl/server";
import Navbar from "../../components/navbar";
import Contact from "../../components/contact";
import Footer from "../../components/footer";

export default async function ContactPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <Contact />
      <Footer />
    </>
  );
}
