import { Deleteicon } from "../icons/Deleteicon";
import { Shareicon } from "../icons/Shareicon";
import { TwitterXIcon } from "../icons/Twittericon";
import { Youtubeicon } from "../icons/Youtubeicon";

interface CardProps{
    title:string,
    link:string,
    type:"twitter"|"youtube"
}
export function Card({title,link,type}: CardProps){
    const embedUrl = link
  .replace('youtube.com/watch?v=', 'youtube.com/embed/')
  .replace('youtu.be/', 'youtube.com/embed/');
    return<>
    <div className="p-4 bg-white rounded-md border-gray-200 max-w-72 border min-h-32 min-w-64">
        <div className="flex justify-between">
           <div className="flex items-center text-base">
               {type==="youtube"?<div className="text-sl pr-2"><Youtubeicon/></div>:<div className=" text-sl pr-2"><TwitterXIcon/></div>}
               {title}
           </div>
           <div className="flex items-center">
                <div className="pr-2 text-gray-500"><a href={link} target="_blank"><Shareicon/></a></div>
                <div  className="pr-2 text-gray-500"><Deleteicon/></div>

           </div>
        </div>
        <div className="pt-4 ">
            {type==="youtube"&& <iframe className="w-full" src={embedUrl} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>}
            {type==="twitter" && <blockquote className="twitter-tweet"><a href={link.replace('x.com','twitter.com')}></a></blockquote> 
}
                    
        </div> 
    </div>
    </>
}

