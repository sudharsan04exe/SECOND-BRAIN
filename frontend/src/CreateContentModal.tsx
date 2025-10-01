import { useRef, useState } from "react";
import { Button } from "./components/Button";
import { Crossicon } from "./icons/Crossicon";
import { Input } from "./components/Input";
import { BACKEND_URL } from "./config";
import axios from "axios";

enum ContentType {
  Youtube = "youtube",
  Twitter = "twitter"
}

interface CreateContentModalProps {
  Open: boolean;
  onClose: () => void;
}

export function CreateContentModal({ Open, onClose }: CreateContentModalProps) {
  const titleRef = useRef<HTMLInputElement>(null);
  const linkRef = useRef<HTMLInputElement>(null);
  const [type, setType] = useState(ContentType.Youtube);

  async function addContent() {
    const title = titleRef.current?.value;
    const link = linkRef.current?.value;
     await axios.post(`${BACKEND_URL}/api/v1/createcontent`,{
        link,
        title,
        type
     },{
        headers:{
            "Authorization": localStorage.getItem("token")
        }
     }) 
     onClose();
  }

  if (!Open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-80 backdrop-blur-sm" />

      {/* Modal window with original width */}
      <div className="relative bg-white p-6 rounded shadow-xl z-10 min-w-68">
        <div className="flex justify-end">
          <button onClick={onClose} className="text-gray-600 hover:text-gray-800">
            <Crossicon />
          </button>
        </div>

        <h2 className="text-2xl font-medium mb-4">Add Content</h2>

        <Input ref={titleRef} placeholder="Title" className="mb-3" />
        <Input ref={linkRef} placeholder="Link" className="mb-4" />

        <div className="mb-4">
          <span className="font-medium">Type:</span>
          <div className="flex gap-2 mt-2">
            <Button
              text="YouTube"
              variant={type === ContentType.Youtube ? "primary" : "secondary"}
              onClick={() => setType(ContentType.Youtube)}
            />
            <Button
              text="Twitter"
              variant={type === ContentType.Twitter ? "primary" : "secondary"}
              onClick={() => setType(ContentType.Twitter)}
            />
          </div>
        </div>

        <div className="text-right">
          <Button onClick={addContent} variant="primary" text="Submit" />
        </div>
      </div>
    </div>
  );
}
