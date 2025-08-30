import React from "react";
import { Link, useLoaderData, useParams } from "react-router-dom";

const Details = () => {
  const { id } = useParams();

  const dId = parseInt(id);

  const data = useLoaderData();

  console.log(data);

  //console.log(typeof id, typeof dId, typeof data[0].id);

  const donation = data.find((donation) => donation.id === dId);
  console.log(donation);

  const { title, image, description, status, contact, division } = donation;

  const handleSubmit = () => {
    console.log("submit");
  };

  return (
    <div className="card lg:card-side bg-base-100 shadow-xl">
      <div className="w-1/2 h-[700px] my-10">
        <img className="w-[500px] h-[700px] mx-auto" src={image} alt="Album" />
      </div>
      <div className="w-1/2 p-5 mt-20">
        <h2 className="card-title">{title}</h2>
        <p className="pt-3">
          <span className="font-semibold">Description : </span>
          {description}
        </p>
        <p className="pt-3">
          <span className="font-semibold">Status : </span>
          {status}
        </p>
        <p className="pt-3">
          <span className="font-semibold">Contact : </span>
          {contact}
        </p>
        <p className="pt-3">
          <span className="font-semibold">Division : </span>
          {division}
        </p>
        <p className="pt-3 mb-5 text-2xl font-bold">
          Donation For {`${title}   ${division}`}
        </p>
        <form className="flex gap-5" onSubmit={handleSubmit()}>
          <div>
            <label className="input input-bordered flex items-center gap-2 mb-5">
              <input type="text" className="grow" placeholder="First Name" />
            </label>
            <label className="input input-bordered flex items-center gap-2  mb-5">
              <input type="text" className="grow" placeholder="Email" />
            </label>
            <select className="select select-bordered w-full max-w-xs mb-5">
              <option disabled selected>
                Item type
              </option>
              <option>Blanket</option>
              <option>Jacket</option>
              <option>Sweater</option>
            </select>
            <label className="input input-bordered flex items-center gap-2  mb-5">
              <input
                type="text"
                className="grow"
                placeholder="Note (Optional)"
              />
            </label>
          </div>
          <div>
            <label className="input input-bordered flex items-center gap-2  mb-5">
              <input type="email" className="grow" placeholder="Last Name" />
            </label>
            <label className="input input-bordered flex items-center gap-2  mb-5">
              <input type="text" className="grow" placeholder="Contact No" />
            </label>
            <label className="input input-bordered flex items-center gap-2  mb-5">
              <input
                type="number"
                className="grow"
                placeholder="Quantity of item"
              />
            </label>
            <label className="input input-bordered flex items-center gap-2  mb-5">
              <input
                type="text"
                className="grow"
                placeholder="Pick Up Location"
              />
            </label>
          </div>
        </form>
        <div className="card-actions justify-left">
          <button className="btn btn-primary w-44">Donate Now</button>
        </div>
      </div>
    </div>
  );
};

export default Details;
