import { Banner, Brands, Arrivals, Selling, Type, Review } from "@/components/homePageSections/index";

export default function Home() {
  return (
    <div className="container">
      <Banner />
      <Brands />
      <Arrivals />
      <Selling />
      <Type />
      <Review />
    </div>
  );
}