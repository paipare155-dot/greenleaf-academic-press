import Hero from "../components/home/Hero";
import FeaturedBooks from "../components/home/FeaturedBooks";
import WhyChoose from "../components/home/WhyChoose";
import PublicationProcess from "../components/home/PublicationProcess";
import Testimonials from "../components/home/Testimonials";

function Home() {
  return (
    <>
      <Hero />
      <FeaturedBooks />
      <WhyChoose />
      <PublicationProcess />
      <Testimonials />
    </>
  );
}

export default Home;