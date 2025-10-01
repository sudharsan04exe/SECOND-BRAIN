import type { ReactElement } from "react";

interface SidebarItemProps {
  text: string;
  icon: ReactElement;
  active?: boolean;
  onClick?: () => void;
}

export function SidebarItem({text,icon,active,onClick}:SidebarItemProps){
    return <div onClick={onClick} className={`flex text-lg text-gray-700 items-center cursor-pointer hover:bg-gray-200 rounded max-w-68 pl-5 transition-all duration-500 ${active?"bg-gray-200 font-semibold": "hover:bg-gray-100"}` }>
        <div className="p-3">{icon}</div>
        <div className=" text-base">{text}</div>
    </div>
}
