import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function GameCard() {
  return (
    <Card className="group relative w-[300px] overflow-hidden rounded-3xl border-0 shadow-xl transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl">
      
      {/* Image Section */}
      <div className="relative h-[170px] w-full overflow-hidden">
        <Image
          src="https://dummyjson.com/image/200x200"  // change to your image
          alt="Game Character"
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Bottom Curved Section */}
      <CardContent className="relative -mt-6 rounded-t-[40px] bg-linear-to-br from-yellow-300 to-yellow-600 p-5 text-white shadow-inner">

        {/* Logo Badge */}
        <div className="absolute -top-7 left-4 h-12 w-12 overflow-hidden rounded-2xl shadow-lg">
          <Image
            src="https://dummyjson.com/image/200x200" // change icon
            alt="Game Logo"
            width={48}
            height={48}
            className="object-cover"
          />
        </div>

        {/* Text */}
        <p className="mt-6 text-sm opacity-90">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eligendi accusantium vitae.
        </p>

        {/* Date */}
        <span className="mt-4 block text-xs opacity-80">30.11.2022</span>

        {/* Hover Button */}
        <Button
          variant="secondary"
          className="mt-4 rounded-full bg-white text-black shadow-md transition-all hover:bg-gray-100"
        >
          Learn More
        </Button>
      </CardContent>
    </Card>
  );
}
