import React from 'react';
import Carousel from './Carousel';
import About from './AboutSection';
import Services from './Services';
import WorkingProcess from './WorkingProcess';
import ProjectsFaqContact from './ProjectsFaqContact';
import Testimonials from './Testimonials';
import WhyChooseUs from './WhyChooseUs';
import Blog from './Blog';
import VideoSlider from './VideoSlider';


const HeroSection = () => {
  
  return (

    <div className="th-hero-wrapper hero-1" id="hero">
              {/* <Carousel/> */}
              <VideoSlider/>
              <About/>
              <Services/>
              <WorkingProcess/>
              <ProjectsFaqContact/>
              <Testimonials/>
              <WhyChooseUs/>
              <Blog/>
    </div>
  );
};

export default HeroSection;
