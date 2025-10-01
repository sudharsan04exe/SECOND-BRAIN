import type { ReactElement } from "react";

export function SidebarItem({text,icon}:{
    text:string;
    icon:ReactElement;
}){
    return <div className="flex text-lg text-gray-700 items-center cursor-pointer hover:bg-gray-200 rounded max-w-68 pl-5 transition-all duration-500">
        <div className="p-3">{icon}</div>
        <div className=" text-base">{text}</div>
    </div>


}