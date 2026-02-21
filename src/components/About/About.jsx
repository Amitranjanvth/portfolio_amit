import React from 'react';
import Tilt from 'react-parallax-tilt';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react'
import { SplitText} from 'gsap/all'
import amit from '/WhatsApp Image 2025-08-22 at 18.04.48_1158a8a1.jpg'

const About = () => {
useGSAP(() => {
		const heroSplit = new SplitText('#text', { type: 'chars, words' });
		

		heroSplit.chars.forEach((char) => char.classList.add('text-gradient'));

		gsap.from(heroSplit.chars, {
		 yPercent: 100,
		 duration: 0.9,
		 ease: 'expo.out',
		 stagger: 0.02
		});
})




  return (
    <section
      id="about"
      className="py-1 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-12 lg:mt-4"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          {/* Greeting */}
          <h1 id='text' className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          {/* Name */}
          <h2 id='text' className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Amit Raj Ranjan
          </h2>
          {/* Skills Heading with Typing Effect */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
      
          </h3>
          {/* About Me Paragraph */}
          <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed">
          I am a passionate B.Tech student and aspiring software developer, currently building my
           skills in web development and problem-solving. I enjoy working on creative frontend projects 
           with modern technologies and continuously exploring new areas to grow as a developer.
          </p>
          {/* Resume Button */}
          <a
            href="https://drive.google.com/file/d/1Vdcba9F-XZVFeb0c8CqjFEIaaPEtk3Bu/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105 "
            style={{
              background: 'linear-gradient(90deg, #efefef, #a855f7)',
              boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',
              border: '2px solid yellow',
            }}
          >
            DOWNLOAD CV
          </a>
          
        </div>
        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center md:justify-end hover:shadow-yellow-400">
          <Tilt
            className="w-48 h-32 sm:w-64 sm:h-64 md:w-[30rem] md:h-[24rem] border-4 border-purple-700 rounded-full "
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
            src={amit}
               alt="Amit ranjan"
              className="w-full h-full rounded-full drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;