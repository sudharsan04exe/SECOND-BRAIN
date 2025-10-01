// import { Logoicon } from "../icons/logoicon";
import { Allicon } from "../icons/Allicon";
import { Logoicon } from "../icons/logoicon";
import { TwitterXIcon } from "../icons/Twittericon";
import { Youtubeicon } from "../icons/Youtubeicon";
import { SidebarItem } from "./SidebarItem";
import { useState } from "react";

interface SidebarProps {
  onFilterChange: (type: "youtube" | "Twitter" | "all") => void;
}

export function Sidebar({ onFilterChange }: SidebarProps) {
  const [active, setActive] = useState<"youtube" | "Twitter" | "all">("all");

  function handleClick(type: "youtube" | "Twitter" | "all") {
    setActive(type);
    onFilterChange(type);
  }

  return (
    <div className="h-screen bg-white border-r w-72 fixed left-0 top-0">
      <div className="pt-4">
        <div className="flex pl-4 pt-3 pb-3 items-center">
          <div><Logoicon /></div>
          <div className="text-2xl font-semibold p-2">BRAINLY</div>
        </div>
        <SidebarItem
          text="All"
          icon={<Allicon/>}
          active={active === "all"}
          onClick={() => handleClick("all")}
        />
        <SidebarItem
          text="Twitter"
          icon={<TwitterXIcon />}
          active={active === "Twitter"}
          onClick={() => handleClick("Twitter")}
        />
        <SidebarItem
          text="Youtube"
          icon={<Youtubeicon />}
          active={active === "youtube"}
          onClick={() => handleClick("youtube")}
        />
      </div>
    </div>
  );
}
