import Services from "@/components/templates/services/services";
import React from "react";

import Portofolio from "../../templates/portofolio/portofolio";
import CTA from "@/components/templates/CTA";
import Footer from "@/components/templates/footer";

const Group1 = () => {
  return (
    <div className="bg-[linear-gradient(to_bottom,#FDF3F3_0%,#006190_46%,#FDF3F3_100%)] min-h-screen w-full">
      <Services />
      <div>
        <Portofolio />
      </div>
      <div>
        <CTA />
      </div>
      <div className="">
        <Footer />
      </div>
    </div>
  );
};

export default Group1;
