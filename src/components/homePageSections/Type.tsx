"use client";

import casualImage from "../../../public/images/Casual.png";
import formalImage from "../../../public/images/Formal.png";
import partyImage from "../../../public/images/Party.png";
import gymImage from "../../../public/images/Gym.png";

export const Type = () => {
  return (
    <section className="container !mt-[80px]">
      <div className="bg-[#F0F0F0] rounded-[40px] px-[64px] pt-[70px] pb-[76px]">
        <h1 className="text-center text-[48px] leading-[58px] font-[900] uppercase text-black mb-[64px]">
          Browse by dress style
        </h1>

        <div className="grid grid-cols-[407px_684px] gap-[20px] justify-center mb-[20px]">
          <div
            style={{
              backgroundImage: `url(${casualImage.src})`
            }}
            className="h-[289px] rounded-[20px] bg-white bg-cover bg-center overflow-hidden"
          >
            <h2 className="pt-[25px] pl-[36px] text-[36px] leading-[49px] font-[700] text-black">
              Casual
            </h2>
          </div>

          <div
            style={{
              backgroundImage: `url(${formalImage.src})`,
            }}
            className="h-[289px] rounded-[20px] bg-white bg-cover bg-center overflow-hidden"
          >
            <h2 className="pt-[25px] pl-[36px] text-[36px] leading-[49px] font-[700] text-black">
              Formal
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-[684px_407px] gap-[20px] justify-center">
          <div
            style={{
              backgroundImage: `url(${partyImage.src})`,
            }}
            className="h-[289px] rounded-[20px] bg-white bg-cover bg-center overflow-hidden"
          >
            <h2 className="pt-[25px] pl-[36px] text-[36px] leading-[49px] font-[700] text-black">
              Party
            </h2>
          </div>

          <div
            style={{
              backgroundImage: `url(${gymImage.src})`,
            }}
            className="h-[289px] rounded-[20px] bg-white bg-cover bg-center overflow-hidden"
          >
            <h2 className="pt-[25px] pl-[36px] text-[36px] leading-[49px] font-[700] text-black">
              Gym
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
};