import React from "react";

import { PricingTable } from "@clerk/clerk-react";

const Plan = () => {
  return (
    <div className="bg-black w-full">

    <div className="max-w-2xl mx-auto z-20 py-30 ">
      <div className="text-center">
        <h2 className="text-secondary text-[42px] font-semibold">
          Choose Your Plan
        </h2>
        <p className="text-white max-w-lg mx-auto" >
          Select the plan that best fits your needs and start your journey with
          us today!
        </p>
      </div>
      <div className="m-14">
        <PricingTable  />
      </div>
    </div>
    </div>
  );
};

export default Plan;
