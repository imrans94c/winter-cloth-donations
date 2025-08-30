import React from "react";
import { useLoaderData } from "react-router-dom";
import DonationCard from "../Donation/DonationCard";

const DonationCampaigns = () => {
  const donations = useLoaderData();
  // console.log(donations);
  return (
    <div>
      <div className="grid grid-cols-4 gap-10 mt-10">
        {donations.map((donation) => (
          <DonationCard donation={donation} key={donation.id}></DonationCard>
        ))}
      </div>
    </div>
  );
};

export default DonationCampaigns;
