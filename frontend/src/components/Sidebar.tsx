import { Logoicon } from "../icons/logoicon";
import { TwitterXIcon } from "../icons/Twittericon";
import { Youtubeicon } from "../icons/Youtubeicon";
import { SidebarItem } from "./SidebarItem";

export function Sidebar(){
    return <div className="h-screen bg-white border-r w-72 fixed left-0 top-0">
        <div className="pt-4">
            <div className="flex  pl-4 pt-3 pb-3 items-center "><div><Logoicon/></div>
            <div className="text-2xl font-semibold p-2">
                BRAINLY
            </div></div>
            <SidebarItem text="Twitter" icon={<TwitterXIcon/>}/>
             <SidebarItem text="Youtube" icon={<Youtubeicon/>}/>
        </div>
    </div>
}