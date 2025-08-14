import React, { useState } from "react";
import OtpInput from "./OtpInput";

const PhoneOtpForm = () => {
  const [phoneNumber, setphoneNumber] = useState("");
  const [showOtpInput, setshowOtpInput] = useState(false);
  const handlePhoneNumberChange = (e) => {
    setphoneNumber(e.target.value);
  };
  const handlePhoneSubmit = (e) => {
    e.preventDefault();

    //Phone validation
    const phoneRegex = /[^0-9]/g;
    if (phoneNumber.length < 10 || phoneRegex.test(phoneNumber)) {
      alert("Invalid phone number");
      return;
    }

    //Show otp field
    setshowOtpInput(true);
  };

  return (
    <div>
      { !showOtpInput ? <form onSubmit={handlePhoneSubmit}>
        <input
          type="text"
          value={phoneNumber}
          onChange={handlePhoneNumberChange}
        />
        <button type="submit">Submit</button>
      </form> : 
      <div>
        <p>Enter OTP sent to {phoneNumber}</p>
        <OtpInput length={4}  />
      </div>
      }
    </div>
  );
};

export default PhoneOtpForm;
