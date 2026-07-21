import React, { useState } from "react";
import Card from "./components/Card";

export interface thisStudentProp {
  name: string;
  age: number;
  class: string;
}
const App = () => {
  // const name: string = "Adekule";

  const [name, setName] = useState("");
  const [course, setcourse] = useState<string[]>([]);
  const [thisStudent, setThisStudent] = useState<thisStudentProp>();
  const [allStudent, setallStudent] = useState<thisStudentProp[]>([]);

  const handleSet = () => {
    setThisStudent({ age: 39, class: "JSS3", name: "Mr Sam" });
  };

  const handleArray = () => {
    setallStudent([
      { age: 12, name: "Sodiq", class: "SS3" },
      { age: 12, name: "Sodiq", class: "SS3" },
    ]);
  };
  return (
    <div>
      <Card
        gender="Male"
        name="Mr Yusuf"
        matric_no={"190955"}
        course={["Biology"]}
        parent_email="jsncdfjns"
      />
      {/* {course.map((subject)=>{
        
      })} */}
    </div>
  );
};

export default App;
