import React from "react";
import UseAuth from "../../Hooks/UseAuth";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { user } = UseAuth();
  return (
    <div>
      <div className="w-screen h-screen text-center">
        <h2 className="text-2xl font-bold">
          Hi, {user.displayName} Welcome To Dashboard
        </h2>
        <h2 className="text-2xl font-semibold mt-5">Profile Information</h2>
        <div className="flex justify-center mt-5">
          <img className="w-[200px] h-[200px]" src={user.photoURL} alt="" />
        </div>
        <h2 className="text-xl mt-5">Name: {user.displayName}</h2>
        <h2 className="text-xl"> Email: {user.email}</h2>
        <Link to="" className="btn btn-primary mt-5">
          Edit Profile
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
