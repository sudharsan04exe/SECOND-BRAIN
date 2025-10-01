import type { ReactElement } from "react";

interface ButtonProps{
    variant:"primary"|"secondary",
    text:string,
    startIcon?: ReactElement,
    endIcon?: ReactElement,
    onClick?:()=>void;
    loading?:boolean
}
const variantClasses={
    "primary":"bg-purple-700 text-white",
    "secondary":"bg-blue-200 text-purple-700"
};

const defaultStyles="px-4 py-2 rounded-md font-light flex items-center "

export function Button({variant, text, startIcon,onClick,loading}: ButtonProps){

    return <button onClick={onClick} className={`${variantClasses[variant]} ${defaultStyles} ${loading?"opacity-45":""}` }disabled={loading}><div className="pr-2">{startIcon}</div>{text}</button>
}