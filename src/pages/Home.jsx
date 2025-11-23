import Hero from "../components/Hero/Hero";
import Section1 from "../components/Section-1/Section1";
import Section2 from "../components/Section-2/Section2";
import Dept from "../components/Section-3/Dept";
import BookAppt from "../components/Section-4/BookAppt";
import Partners from "../components/Section-6/Partners";
import Testimonals from "../components/Section-5/Testimonals";

const Home = () => {
  return (
    <>
      <Hero />
      <Section1 />
      <Section2/>
      <Dept/>
      <BookAppt/>
      <Testimonals/>
      <Partners/>
    </>
  );
};

export default Home;
