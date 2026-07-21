import React from "react";

interface cardProp {
  name: string;
  matric_no: number | string;
  gender: "Male" | "Female";
  course: string[];
  parent_email?: string;
}

const Card = ({ name, matric_no, gender, course }: cardProp) => {
  return (
    <>
      <div>
        <h3>Welcome, {name}</h3>
        <h5>Matric_No: {matric_no}</h5>
        <p>Gender:{gender}</p>
      </div>
    </>
  );
};

export default Card;
