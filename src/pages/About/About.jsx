import "./About.css";
import React from "react";
import car3 from "../../assets/image/car3.png";
const About = () => {
  return (
    <section className="p-14">
      <div className="flex justify-around ">
        <div>
          <h1 className="text-4xl font-bold">
            Lorem Lorem ipsum dolor sit amet consectetur.{" "}
          </h1>
          <p className="mt-10 mb-14">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab mollitia
            repellendus quae aut recusandae.
          </p>
          <a
            href="#"
            className="p-4 border-black border-1 rounded mt-14 bg-black text-white duration-300 ease-in-out hover:bg-white hover:text-black"
          >
            Get Started →{" "}
          </a>
        </div>
        <div>
          <img
            src={car3}
            alt=""
            className="w-2xl sm:row-auto md:row-auto xl:row-auto lg:col-autosm:col-auto md:col-auto xl:col-auto lg:col-auto "
          />
        </div>
      </div>
    </section>
  );
};

export default About;
