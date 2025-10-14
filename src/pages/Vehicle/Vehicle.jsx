import "./Vehicle.css";
import green from "../../assets/image/546.svg";
import React from "react";
import record from "../../assets/image/record.svg";
import bg1 from "../../assets/image/bg11.svg";
import vector from "../../assets/image/Vector.svg";
import Icon3 from "../../assets/image/Icon3.svg";
import rr from "../../assets/image/rr.svg";
import car3 from "../../assets/image/car3.png";
import car4 from "../../assets/image/car4.png";
import car5 from "../../assets/image/car5.png";
import car6 from "../../assets/image/car6.png";
import car7 from "../../assets/image/car7.png";
const Vehicle = () => {
  return (
    <section>
      <h2 className="text-6xl  pt-14 ps-14">Explore All Vehicles</h2>
      <div className="mt-14  border-b-2 border-gray-100">
        <ul className="flex mx-14 ">
          <li className="text-3xl border-b-4 hover:border-b-amber-900">
            <button className="cursor-pointer">Recent Cars</button>
          </li>
          <li className="text-3xl mx-4">
            <button className="cursor-pointer">Featured Cars</button>
          </li>
          <li className="text-3xl mx-4">
            <button className="cursor-pointer">Popular Cars</button>
          </li>
        </ul>
      </div>
      <div className="flex justify-between flex-wrap ">
        <div class=" rounded bg-amber-50 mt-14 mx-10 mb-14 relativesm:row-auto  md:row-auto xl:row-auto lg:row-auto ">
          <img src={bg1} alt="" className="w-full h-auto" />
          <a href="#">
            <span class="bg-green-600 text-white text-xs px-2 py-1 rounded absolute  ">
              Great Price
            </span>
          </a>
          <div class="p-4">
            <span class="text-lg font-semibold mt-2 block">
              Toyota Camry New
            </span>
            <p class="text-gray-600 text-sm">
              3.5 D5 PowerPulse Momentum 5dr AW...
            </p>

            <div class="flex justify-between text-gray-700 text-sm mt-3">
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>20 Miles</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={Icon3} alt="" /> <span>Petrol</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>Automatic</span>
              </div>
            </div>

            <div class="flex justify-between items-center mt-4">
              <span class="text-xl font-bold">$40,000</span>
              <a href="#" class="text-blue-600  hover:underline">
                View Details
              </a>
            </div>
          </div>
        </div>
        <div class="rounded bg-amber-50 m-14 relative sm:row-auto sm:col-auto md:col-auto xl:col-auto lg:col-auto md:row-auto xl:row-auto lg:row-auto ">
          <img src={rr} alt="" className="w-full h-auto" />
          <a href="#">
            <span class="bg-green-600 text-white text-xs px-2 py-1 rounded absolute ">
              Great Price
            </span>
          </a>
          <div class="p-4">
            <span class="text-lg font-semibold mt-2 block">
              Toyota Camry New
            </span>
            <p class="text-gray-600 text-sm">
              3.5 D5 PowerPulse Momentum 5dr AW...
            </p>

            <div class="flex justify-between text-gray-700 text-sm mt-3">
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>20 Miles</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={Icon3} alt="" /> <span>Petrol</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>Automatic</span>
              </div>
            </div>

            <div class="flex justify-between items-center mt-4">
              <span class="text-xl font-bold">$40,000</span>
              <a href="#" class="text-blue-600  hover:underline">
                View Details
              </a>
            </div>
          </div>
        </div>
        <div class=" rounded bg-amber-50 m-14 relative sm:col-auto md:col-auto xl:col-auto lg:col-auto sm:row-auto md:row-auto xl:row-auto lg:row-auto">
          <img src={car3} alt="" className="w-full h-auto" />
          <a href="#">
            <span class="bg-green-600 text-white text-xs px-2 py-1 rounded absolute  ">
              Great Price
            </span>
          </a>
          <div class="p-4">
            <span class="text-lg font-semibold mt-2 block">
              Toyota Camry New
            </span>
            <p class="text-gray-600 text-sm">
              3.5 D5 PowerPulse Momentum 5dr AW...
            </p>

            <div class="flex justify-between text-gray-700 text-sm mt-3">
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>20 Miles</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={Icon3} alt="" /> <span>Petrol</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>Automatic</span>
              </div>
            </div>

            <div class="flex justify-between items-center mt-4">
              <span class="text-xl font-bold">$40,000</span>
              <a href="#" class="text-blue-600  hover:underline">
                View Details
              </a>
            </div>
          </div>
        </div>
        <div class=" rounded bg-amber-50 m-14 relative sm:col-auto md:col-auto xl:col-auto lg:col-auto sm:row-auto md:row-auto xl:row-auto lg:row-auto">
          <img src={car4} alt="" className="w-full h-auto" />
          <a href="#">
            <span class="bg-green-600 text-white text-xs px-2 py-1 rounded absolute ">
              Great Price
            </span>
          </a>
          <div class="p-4">
            <span class="text-lg font-semibold mt-2 block">
              Toyota Camry New
            </span>
            <p class="text-gray-600 text-sm">
              3.5 D5 PowerPulse Momentum 5dr AW...
            </p>

            <div class="flex justify-between text-gray-700 text-sm mt-3">
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>20 Miles</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={Icon3} alt="" /> <span>Petrol</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>Automatic</span>
              </div>
            </div>

            <div class="flex justify-between items-center mt-4">
              <span class="text-xl font-bold">$40,000</span>
              <a href="#" class="text-blue-600  hover:underline">
                View Details
              </a>
            </div>
          </div>
        </div>
        <div class=" rounded bg-amber-50 mt-14 mx-4 mb-14 relative  sm:col-auto md:col-auto xl:col-auto lg:col-auto sm:row-auto md:row-auto xl:row-auto lg:row-auto ">
          <img src={car5} alt="" className="w-full h-auto" />
          <a href="#">
            <span class="bg-green-600 text-white text-xs px-2 py-1 rounded absolute ">
              Great Price
            </span>
          </a>
          <div class="p-4">
            <span class="text-lg font-semibold mt-2 block">
              Toyota Camry New
            </span>
            <p class="text-gray-600 text-sm">
              3.5 D5 PowerPulse Momentum 5dr AW...
            </p>

            <div class="flex justify-between text-gray-700 text-sm mt-3">
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>20 Miles</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={Icon3} alt="" /> <span>Petrol</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>Automatic</span>
              </div>
            </div>

            <div class="flex justify-between items-center mt-4">
              <span class="text-xl font-bold">$40,000</span>
              <a href="#" class="text-blue-600  hover:underline">
                View Details
              </a>
            </div>
          </div>
        </div>
        <div class=" rounded bg-amber-50 m-14 relativesm:col-auto md:col-auto xl:col-auto lg:col-auto  sm:row-auto md:row-auto xl:row-auto lg:row-auto ">
          <img src={car6} alt="" className="w-full h-auto" />
          <a href="#">
            <span class="bg-green-600 text-white text-xs px-2 py-1 rounded absolute  ">
              Great Price
            </span>
          </a>
          <div class="p-4">
            <span class="text-lg font-semibold mt-2 block">
              Toyota Camry New
            </span>
            <p class="text-gray-600 text-sm">
              3.5 D5 PowerPulse Momentum 5dr AW...
            </p>

            <div class="flex justify-between text-gray-700 text-sm mt-3">
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>20 Miles</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={Icon3} alt="" /> <span>Petrol</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>Automatic</span>
              </div>
            </div>

            <div class="flex justify-between items-center mt-4">
              <span class="text-xl font-bold">$40,000</span>
              <a href="#" class="text-blue-600  hover:underline">
                View Details
              </a>
            </div>
          </div>
        </div>
        <div class=" rounded bg-amber-50 m-14 relative sm:col-auto md:col-auto xl:col-auto lg:col-auto sm:row-auto md:row-auto xl:row-auto lg:row-auto">
          <img src={car7} alt="" className="w-full h-auto" />
          <a href="#">
            <span class="bg-green-600 text-white text-xs px-2 py-1 rounded absolute ">
              Great Price
            </span>
          </a>
          <div class="p-4">
            <span class="text-lg font-semibold mt-2 block">
              Toyota Camry New
            </span>
            <p class="text-gray-600 text-sm">
              3.5 D5 PowerPulse Momentum 5dr AW...
            </p>

            <div class="flex justify-between text-gray-700 text-sm mt-3">
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>20 Miles</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={Icon3} alt="" /> <span>Petrol</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>Automatic</span>
              </div>
            </div>

            <div class="flex justify-between items-center mt-4">
              <span class="text-xl font-bold">$40,000</span>
              <a href="#" class="text-blue-600  hover:underline">
                View Details
              </a>
            </div>
          </div>
        </div>
        <div class=" rounded bg-amber-50 m-14 relative sm:col-auto md:col-auto xl:col-auto lg:col-auto sm:row-auto md:row-auto xl:row-auto lg:row-auto">
          <img src={bg1} alt="" className="w-full h-auto" />
          <a href="#">
            <span class="bg-green-600 text-white text-xs px-2 py-1 rounded absolute ">
              Great Price
            </span>
          </a>
          <div class="p-4">
            <span class="text-lg font-semibold mt-2 block">
              Toyota Camry New
            </span>
            <p class="text-gray-600 text-sm">
              3.5 D5 PowerPulse Momentum 5dr AW...
            </p>

            <div class="flex justify-between text-gray-700 text-sm mt-3">
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>20 Miles</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={Icon3} alt="" /> <span>Petrol</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>Automatic</span>
              </div>
            </div>

            <div class="flex justify-between items-center mt-4">
              <span class="text-xl font-bold">$40,000</span>
              <a href="#" class="text-blue-600  hover:underline">
                View Details
              </a>
            </div>
          </div>
        </div>
        <div class=" rounded bg-amber-50 mt-14 mx-4 mb-14 relative sm:col-auto md:col-auto xl:col-auto lg:col-auto  sm:row-auto md:row-auto xl:row-auto lg:row-auto ">
          <img src={bg1} alt="" className="w-full h-auto" />
          <a href="#">
            <span class="bg-green-600 text-white text-xs px-2 py-1 rounded absolute">
              Great Price
            </span>
          </a>
          <div class="p-4">
            <span class="text-lg font-semibold mt-2 block">
              Toyota Camry New
            </span>
            <p class="text-gray-600 text-sm">
              3.5 D5 PowerPulse Momentum 5dr AW...
            </p>

            <div class="flex justify-between text-gray-700 text-sm mt-3">
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>20 Miles</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={Icon3} alt="" /> <span>Petrol</span>
              </div>
              <div class="flex items-center gap-1">
                <img src={vector} alt="" /> <span>Automatic</span>
              </div>
            </div>

            <div class="flex justify-between items-center mt-4">
              <span class="text-xl font-bold">$40,000</span>
              <a href="#" class="text-blue-600  hover:underline">
                View Details
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vehicle;
