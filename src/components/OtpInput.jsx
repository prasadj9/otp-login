import React, { useEffect, useRef, useState } from "react";

const OtpInput = ({ length = 4, onOtpSubmit = () => {} }) => {
  const [otp, setotp] = useState(new Array(length).fill(""));
  const inputRefs = useRef([])

  useEffect(() => {
    if(inputRefs.current[0]) {
        inputRefs.current[0].focus();
    }
  }, [])

  const handleChange = (e, index) => {
    const value = e.target.value;
    if(isNaN(value)) return;
    const updatedOtp = [...otp];
    updatedOtp[index] = value.substring(value.length - 1); //take only latest and only one input
    setotp(updatedOtp)

    //Move to next field if current field is filled
    if(value && index < length - 1 && inputRefs.current[index + 1]) {
        inputRefs.current[index + 1].focus()
    }
    if(index + 1 === length) {
        inputRefs.current[index].blur();
        const combinedOtp = updatedOtp.join("");
        onOtpSubmit(combinedOtp);
    }
  };
  const handleClick = (index) => {
    inputRefs.current[index].setSelectionRange(1,1);

    //Optional
    if(index > 0 && !otp[index - 1]) {
        inputRefs.current[otp.indexOf("")].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    //Move focus to previous input field on backspace
    if(e.key === "Backspace" && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
        inputRefs.current[index - 1].focus();
    }
  };

  return (
    <div>
      {otp.map((value, index) => {
        return (
          <input
            key={index}
            type="text"
            ref={(input) => {inputRefs.current[index] = input }}
            value={otp[index]}
            onChange={(e) => handleChange(e, index)}
            onClick={() => handleClick(index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className="otpInput"
          />
        );
      })}
    </div>
  );
};

export default OtpInput;
