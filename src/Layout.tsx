import React from "react";
import type { thisStudentProp } from "./App";

const Layout = ({
  children,
  setAllStudent,
}: {
  children: React.ReactNode;
  setAllStudent: React.Dispatch<React.SetStateAction<thisStudentProp[]>>;
}) => {
  return (
    <>
      <nav> this is the navbar</nav>
      <main>{children}</main>
      <footer>this is the footer</footer>
    </>
  );
};

export default Layout;
