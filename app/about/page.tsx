import React from "react";
import { Button } from "@ui/button";
import { BadgeCheck } from "lucide-react";
import Btn from "./Btn"

export default function page() {
  return (
    <div className="h-screen flex items-center justify-center">
      <Button className="bg-mythemecolor">
        <BadgeCheck />
        Hello Word!
      </Button>
      <Btn disabled={true}/>
    </div>
  );
}
