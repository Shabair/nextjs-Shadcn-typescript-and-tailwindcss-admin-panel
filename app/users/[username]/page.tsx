import CardList from "@/components/customUi/CardList";
import AppBreadcrumb from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/badge";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Progress } from "@/components/ui/progress";
import {
  AtSign,
  BadgeCheck,
  Candy,
  Citrus,
  MapPin,
  Phone,
  Podcast,
  Shield,
  User,
  UserCogIcon,
} from "lucide-react";
import {
  Sheet,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import EditUser from "@/components/customUi/EditUser";
import { ChartLineMultiple } from "@/components/charts/AppLineChart";

export default async function SingleUserPage() {
  return (
    <>
      <div className="px-4 breadcrumb">
        <AppBreadcrumb />
      </div>
      {/* CONTAINER */}
      <div className="mt-4 flex flex-col xl:flex-row gap-8">
        {/* Left */}
        <div className="w-full xl:w-1/3 space-y-6">
          {/* USER BADGES CONTAINER */}
          <div className="bg-primary-foreground rounded-lg p-4">
            <h1 className="text-xl font-semibold">User Badge</h1>
            <div className="flex mt-4 gap-4">
              <HoverCard>
                <HoverCardTrigger>
                  <BadgeCheck
                    size={25}
                    className="rounded-full bg-blue-500/30 border border-blue-500/50 p-1"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Verfied User</h1>
                  <p className="text-sm text-muted-foreground">
                    This user is verified.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Shield
                    size={25}
                    className="rounded-full bg-green-500/30 border border-green-500/50 p-1"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Popular</h1>
                  <p className="text-sm text-muted-foreground">
                    This user is Popular.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Candy
                    size={25}
                    className="rounded-full bg-yellow-500/30 border border-yellow-500/50 p-1"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Verfied User</h1>
                  <p className="text-sm text-muted-foreground">
                    This user is verified.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Citrus
                    size={25}
                    className="rounded-full bg-orange-500/30 border border-orange-500/50 p-1"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Verfied User</h1>
                  <p className="text-sm text-muted-foreground">
                    This user is verified.
                  </p>
                </HoverCardContent>
              </HoverCard>
            </div>
          </div>
          {/* INFORMATION CONTAINER */}
          <div className="bg-primary-foreground rounded-lg p-4 space-y-2">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold">User Information</h1>
              <Sheet>
                <SheetTrigger asChild>
                  <Button className="cursor-pointer">Edit User</Button>
                </SheetTrigger>
                <EditUser />
              </Sheet>
            </div>
            <div className="mt-4">
              <div className="flex flex-col gap-2 mb-8">
                <p className="text-muted-foreground text-am">
                  Profile Completion
                </p>
                <Progress value={55} />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <User size={13} />
              <span className="font-bold">Username:</span>
              <span>Shaib</span>
            </div>
            <div className="flex items-center gap-2">
              <AtSign size={13} />
              <span className="font-bold">Email: </span>
              <span>ShaibAbdul@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={13} />
              <span className="font-bold">Phone No: </span>
              <span>+918238761728</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={13} />
              <span className="font-bold">Location: </span>
              <span>Brisbane</span>
            </div>
            <div className="flex items-center gap-2">
              <Podcast size={13} />
              <span className="font-bold">Postal Code: </span>
              <span>4122</span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <UserCogIcon size={13} />
                <span className="font-bold">Role: </span>
                <Badge>Admiin</Badge>
              </div>
              <p className="text-muted-foreground text-sm">
                Joined on 25/10/2025
              </p>
            </div>
          </div>
          {/* CARD LIST  CONTAINER */}
          <div className="bg-primary-foreground rounded-lg p-4">
            <CardList title="Popular Content" />
          </div>
        </div>
        {/* Right  */}
        <div className="w-full xl:w-2/3 space-y-6">
          {/* USER CARD CONTAINER */}
          <div className="bg-primary-foreground rounded-lg p-4">User Card</div>
          {/* CHART CONTAINER */}
          <div className="bg-primary-foreground rounded-lg p-4">
            <ChartLineMultiple />
          </div>
        </div>
      </div>
    </>
  );
}
