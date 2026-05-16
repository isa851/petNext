"use client";

import { ArrowLeft, ArrowRight } from "@deemlol/next-icons";
import Box from "@mui/material/Box";
import Rating from "@mui/material/Rating";
import StarIcon from "@mui/icons-material/Star";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import frame from "../../../public/icons/Frame.svg";

const reviews = [
  {
    id: 1,
    rating: 1,
    name: "Sarah M.",
    description:
      `"I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."`,
  },
  {
    id: 2,
    rating: 2,
    name: "Alex K.",
    description:
      `"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions."`,
  },
  {
    id: 3,
    rating: 4,
    name: "James L.",
    description:
      `"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends."`,
  },
  {
    id: 3,
    rating: 5,
    name: "Robert F.",
    description:
      `"The clothing quality is excellent and the delivery was super fast. Definitely ordering again."`,
  },
];

export const Review = () => {
  return (
    <section className="container !mt-[80px]">
      <div className="flex items-center justify-between mb-[40px]">
        <h1 className="text-[48px] leading-[58px] font-[900] uppercase text-black">
          OUR HAPPY CUSTOMERS
        </h1>

        <div className="flex items-center gap-[16px]">
          <button className="bg-[transparent] review-prev cursor-pointer">
            <ArrowLeft fontSize={28} />
          </button>

          <button className="bg-[transparent] review-next cursor-pointer">
            <ArrowRight fontSize={28} />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={3}
        navigation={{
          prevEl: ".review-prev",
          nextEl: ".review-next",
        }}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1200: {
            slidesPerView: 3,
          },
        }}
      >
        {reviews.map((review) => (
          <SwiperSlide key={review.id}>
            <div className="border border-[#0000001A] rounded-[20px] px-[32px] py-[28px] bg-white min-h-[240px]">
              <Box sx={{ display: "flex", alignItems: "center", mb: "15px" }}>
                <Rating
                  name="read-only"
                  value={review.rating}
                  readOnly
                  sx={{
                    color: "#FFC633",
                    fontSize: "24px",
                  }}
                  emptyIcon={
                    <StarIcon
                      style={{ opacity: 0.3 }}
                      fontSize="inherit"
                    />
                  }
                />
              </Box>

              <div className="flex items-center gap-[6px] mb-[12px]">
                <h3 className="text-[20px] leading-[27px] font-[700] text-black">
                  {review.name}
                </h3>

                <Image
                  src={frame}
                  alt="verified"
                  width={20}
                  height={20}
                />
              </div>

              <p className="text-[16px] leading-[24px] font-[400] text-[#00000099]">
                {review.description}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};