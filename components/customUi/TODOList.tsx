"use client";

import React from "react";
import { ScrollArea } from "../ui/scroll-area";
import { Card } from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { Calendar } from "../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { CalculatorIcon } from "lucide-react";
import {format} from "date-fns"

export default function TODOList() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [open, setOpen] = React.useState(false)

  return (
    <div className="w-auto">
      <div className="p-4">TO DO</div>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger asChild className="w-auto">
          <Button className="w-full">
            <CalculatorIcon />
            {date?format(date, "PPP"):<span>Pick The Date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-0">
          {/* Calender */}
          <Calendar
            mode="single"
            selected={date}
            onSelect={(_date)=>{
                setDate(_date);
                setOpen(false);
            }}
            className="w-auto"
            captionLayout="dropdown"
          />
        </PopoverContent>
      </Popover>

      {/* List */}
      <ScrollArea className="max-h-[300px] mt-4 overflow-auto">
        <div className="flex flex-col gap-2">
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <Checkbox id="terms-2" defaultChecked />
              <div className="grid gap-2">
                <Label htmlFor="terms-2">Accept terms and conditions</Label>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <Checkbox id="terms-3" defaultChecked />
              <div className="grid gap-2">
                <Label htmlFor="terms-3">Accept terms and conditions</Label>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <Checkbox id="terms-4" defaultChecked />
              <div className="grid gap-2">
                <Label htmlFor="terms-4">Accept terms and conditions</Label>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <Checkbox id="terms-5" defaultChecked />
              <div className="grid gap-2">
                <Label htmlFor="terms-5">Accept terms and conditions</Label>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <Checkbox id="terms-6" defaultChecked />
              <div className="grid gap-2">
                <Label htmlFor="terms-6">Accept terms and conditions</Label>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <Checkbox id="terms-7" defaultChecked />
              <div className="grid gap-2">
                <Label htmlFor="terms-7">Accept terms and conditions</Label>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <Checkbox id="terms-8" defaultChecked />
              <div className="grid gap-2">
                <Label htmlFor="terms-8">Accept terms and conditions</Label>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <Checkbox id="terms-9" defaultChecked />
              <div className="grid gap-2">
                <Label htmlFor="terms-9">Accept terms and conditions</Label>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <Checkbox id="terms-10" defaultChecked />
              <div className="grid gap-2">
                <Label htmlFor="terms-10">Accept terms and conditions</Label>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <Checkbox id="terms-11" defaultChecked />
              <div className="grid gap-2">
                <Label htmlFor="terms-11">Accept terms and conditions</Label>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <Checkbox id="terms-12" defaultChecked />
              <div className="grid gap-2">
                <Label htmlFor="terms-12">Accept terms and conditions</Label>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <Checkbox id="terms-13" defaultChecked />
              <div className="grid gap-2">
                <Label htmlFor="terms-13">Accept terms and conditions</Label>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <Checkbox id="terms-14" defaultChecked />
              <div className="grid gap-2">
                <Label htmlFor="terms-14">Accept terms and conditions</Label>
              </div>
            </div>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
}
