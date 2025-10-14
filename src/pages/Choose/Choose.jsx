import "./Choose.css";
import React from "react";
import one from "../../assets/image/iconone.svg";
import two from "../../assets/image/icontwo.svg";
import three from "../../assets/image/iconthree.svg";
import four from "../../assets/image/iconfour.svg";
const Choose = () => {
  return (
    <section className="p-14">
      <h1 className="text-3xl font-bold">Who choose us ?</h1>
      <div className="flex mt-14 gap-7">
        <div className="border-1 rounded border-white hover:border-black hover:cursor-pointer duration-300 p-2 sm:row-auto md:row-auto xl:row-auto lg:col-autosm:col-auto md:col-auto xl:col-auto lg:col-auto ">
          <img src={one} alt="" className="size-10" />
          <h2 className="text-xl font-bold mt-4">Special Financing Offers</h2>
          <p className="mt-4 max-w-xs">
            Lorem ipsum dolor sit amet consectetur adipisicing.
          </p>
        </div>
        <div className=" border-1 rounded border-white hover:border-black hover:cursor-pointer duration-300 p-2 sm:row-auto md:row-auto xl:row-auto lg:col-autosm:col-auto md:col-auto xl:col-auto lg:col-auto ">
          <img src={two} alt="" className="size-10" />
          <h2 className="text-xl font-bold mt-4">Special Financing Offers</h2>
          <p className="mt-4 max-w-xs">
            Lorem ipsum dolor sit amet consectetur adipisicing.
          </p>
        </div>
        <div className=" border-1 rounded border-white hover:border-black hover:cursor-pointer duration-300 p-2 sm:row-auto md:row-auto xl:row-auto lg:col-autosm:col-auto md:col-auto xl:col-auto lg:col-auto ">
          <img src={three} alt="" className="size-10" />
          <h2 className="text-xl font-bold mt-4">Special Financing Offers</h2>
          <p className="mt-4 max-w-xs">
            Lorem ipsum dolor sit amet consectetur adipisicing.
          </p>
        </div>
        <div className=" border-1 rounded border-white hover:border-black hover:cursor-pointer duration-300 p-2 sm:row-auto md:row-auto xl:row-auto lg:col-autosm:col-auto md:col-auto xl:col-auto lg:col-auto  ">
          <img src={four} alt="" className="size-10" />
          <h2 className="text-xl font-bold mt-4">Special Financing Offers</h2>
          <p className="mt-4 max-w-xs">
            Lorem ipsum dolor sit amet consectetur adipisicing.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Choose;
