"use client";
import * as React from "react";
import { Navbar03 } from "../ui/shadcn-io/navbar-03";

export default function NavBar() {
  return (
    <div className="fixed top-0 left-0 w-full z-50 backdrop-blur-md shadow-md">
      <Navbar03 />
    </div>
  );
}
