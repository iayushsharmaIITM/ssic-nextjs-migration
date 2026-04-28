import TopBar from "./TopBar";
import Header from "./Header";
import Footer from "./Footer";
import BackToTop from "./BackToTop";
import RevealOnScroll from "./RevealOnScroll";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopBar />
      <Header />
      {children}
      <Footer />
      <BackToTop />
      <RevealOnScroll />
    </>
  );
}
