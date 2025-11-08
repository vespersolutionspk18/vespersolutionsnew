


import OurServices from "./home/OurServices";

import LeadChange from "./components/LeadChange";
import OurProjects from "./home/OurProjects";
import Blogs from "./home/Blogs";
import ExpandReady from "./components/ExpandReady";
import Footer from "./components/Footer";
import Hero from "./home/Hero";
import AboutUs from "./home/AboutUs";
import HeroUpdated from "./components/HeroUpdated";




export default function Home() {
  return (
    <>
    <div className="hidden lg:block">
<Hero />
    </div>
    <div className="block lg:hidden">
<HeroUpdated />
    </div>
    <AboutUs />
    <OurServices />

    <LeadChange text="Lead The Change" imageSrc="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&q=90" />
    <OurProjects />
    <Blogs />
    <ExpandReady />
    <Footer />
    </>
  );
}
