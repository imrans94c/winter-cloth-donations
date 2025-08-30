import React, { useState } from "react";
import UseAuth from "../../Hooks/UseAuth";

const PasswordResetModal = () => {
  const { resetPass } = UseAuth();
  const [email, setEmail] = useState("");
  const handleSubmit = () => {
    resetPass(email).then(() => {});
  };
  return (
    <div>
      {/* Open the modal using document.getElementById('ID').showModal() method */}
      <label className="label">
        <a
          onClick={() => document.getElementById("my_modal_2").showModal()}
          className="label-text-alt link link-hover"
        >
          Forgot password?
        </a>
      </label>
      <dialog id="my_modal_2" className="modal">
        <div className="modal-box flex flex-col">
          <input type="text" onChange={(e) => setEmail(e.target.value)} />
          <button onClick={handleSubmit}>submit</button>
        </div>
        <div method="dialog" className="modal-backdrop">
          <button className="btn btn-sm btn-accent">close</button>
        </div>
      </dialog>
    </div>
  );
};

export default PasswordResetModal;
