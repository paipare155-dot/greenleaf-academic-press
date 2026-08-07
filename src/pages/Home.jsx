import Hero from "../components/home/Hero";
//import Welcome from "../components/home/Welcome";
import WelcomeVisionMission from "../components/home/WelcomeVisionMission";
import FeaturesRow from "../components/home/FeaturesRow";
import PublishCTA from "../components/home/PublishCTA";
import { Footprints } from "lucide-react";
//import FeaturedBooks from "../components/home/FeaturedBooks";
//import WhyChoose from "../components/home/WhyChoose";
//import PublicationProcessHome from "../components/home/PublicationProcessHome";
//import Testimonials from "../components/home/Testimonials";
//import CTAHome from "../components/home/CTAHome";

function Home() {
  return (
    <>
      <Hero />

      <WelcomeVisionMission />

      <FeaturesRow />

      <PublishCTA />


    </>
  );
}

export default Home;