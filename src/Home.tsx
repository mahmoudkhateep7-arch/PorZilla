import About from "./about";
import Contact from "./contact";
import Footer from "./foot";
import Nav from "./Nav";
import Projects from "./projects";
import Services from "./sevices";

export default function Home() {
  return (
    <>
      <Nav></Nav>
      <About></About>
      <Services></Services>
      <Projects></Projects>
      <Contact></Contact>
      <Footer></Footer>

    </>
  )
}