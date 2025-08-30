import React from "react";
import { Link } from "react-router-dom";

const DonationCard = ({ donation }) => {
  const { id, title, image, description, status, contact, division } = donation;
  return (
    <div className="card card-compact bg-base-100 w-72 h-84 shadow-xl">
      <figure>
        <img className="w-52 h-52" src={image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>{description}</p>
        <div className="card-actions justify-end">
          <Link to={`/details/${id}`} className="btn btn-primary">
            Donate Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DonationCard;
