import React from "react";
import "./Home.css";
import Navbar from "../../assets/components/Navbar/Navbar";
const Home = () => {
  return (
    <section>
      <div className="mt-80 mx-14">
        <span className="text-7xl block text-amber-50">$35,000</span>
        <span className="text-6xl text-amber-50">Mercedes Benz,C class</span>
        <ul className="flex text-amber-50 mt-14">
          <li className="flex ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
            <span className="text-2xl">Petrol</span>
          </li>
          <li className="flex mx-14">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
            <span className="text-2xl"> 100 miles</span>
          </li>
          <li className="flex">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
            <span className="text-2xl">Automatic</span>
          </li>
        </ul>

        <a
          href="#"
          className="p-6 border-2 border-amber-50  text-2xl mt-20 inline-block bg-amber-50 text-black hover:bg-black hover:text-amber-50"
        >
          Learn More
        </a>
      </div>
    </section>
  );
};

export default Home;
