import About from "@/components/about";
import Contact from "@/components/contact";
import Hero from "@/components/hero";
import Materials from "@/components/materials";
import ProcessFlow from "@/components/process-flow";
import Services from "@/components/services";

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <ProcessFlow />
      <Materials />
      <Contact />
    </>
  );
};

export default Home;
