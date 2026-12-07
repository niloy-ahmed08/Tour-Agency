import Contact from "../Feautre/Contact"
import Destinations from "../Feautre/Destinations"
import FeaturedDestinations from "../Feautre/FeaturedDestinations"
import Hero from "../Feautre/Hero"
import VisaServices from "../Feautre/VisaServices"


const Home = () => {
  return (
    <div>
      <Hero/>
      <FeaturedDestinations/>
      <Destinations/>
      <VisaServices/>
      <Contact/>
    </div>
  )
}

export default Home
