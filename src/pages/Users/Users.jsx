import "./Users.css";
import React from "react";
import userone from "../../assets/image/userone.png";
import usertwo from "../../assets/image/usertwo.png";
import userthree from "../../assets/image/userthree.png";
import userfour from "../../assets/image/userfour.png";
const Users = () => {
  return (
    <section className="p-14">
      <h1 className="text-3xl font-bold">Our Team</h1>
      <div className="flex gap-28 p-14">
        <div className="">
          <img src={userone} alt="" />
          <span className="block font-bold mt-4 sm:row-auto md:row-auto xl:row-auto lg:col-autosm:col-auto md:col-auto xl:col-auto lg:col-auto">
            Courtney Henry
          </span>
          <span>Development Menecer</span>
        </div>
        <div className="">
          <img src={usertwo} alt="" />
          <span className="block font-bold mt-4 sm:row-auto md:row-auto xl:row-auto lg:col-autosm:col-auto md:col-auto xl:col-auto lg:col-auto">
            Jerome Belly
          </span>
          <span>SoftWare Tester</span>
        </div>
        <div className="">
          <img src={userthree} alt="" />
          <span className="block font-bold mt-4 sm:row-auto md:row-auto xl:row-auto lg:col-autosm:col-auto md:col-auto xl:col-auto lg:col-auto">
            Arlene Mccon
          </span>
          <span>Sofware Developer</span>
        </div>
        <div className="">
          <img src={userfour} alt="" />
          <span className="block font-bold mt-4 sm:row-auto md:row-auto xl:row-auto lg:col-autosm:col-auto md:col-auto xl:col-auto lg:col-auto ">
            Jenny Wilson
          </span>
          <span>UI/UX designer</span>
        </div>
      </div>
    </section>
  );
};

export default Users;
