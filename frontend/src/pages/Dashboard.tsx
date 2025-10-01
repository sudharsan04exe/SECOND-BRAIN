// import { useEffect, useState } from "react";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Sidebar } from "../components/Sidebar";
import { CreateContentModal } from "../CreateContentModal";
import { Plusicon } from "../icons/Plusicon";
import { Shareicon } from "../icons/Shareicon";
import { useContent } from "../hooks/useContent";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useEffect, useState } from "react";

export function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false);
  const [filterType, setFilterType] = useState<"youtube" | "Twitter" | "all">("all");
  const { contents, refresh } = useContent();
  const { logout } = useAuth();

  useEffect(() => {
    refresh();
  }, [modalOpen]);

  // Share Brain functionality
  const handleShareBrain = async () => {
    try {
      const response = await axios.post(`${BACKEND_URL}/api/v1/brain/share`, {
        share: true
      }, {
        headers: {
          "Authorization": localStorage.getItem("token")
        }
      });
      
      // Extract hash from response message (format: "/share/hash")
      const shareHash = response.data.message.replace("/share/", "");
      const shareUrl = `http://localhost:5173/share/${shareHash}`;
      
      // Copy to clipboard and show alert
      navigator.clipboard.writeText(shareUrl).then(() => {
        alert(`Brain shared! Link copied to clipboard: ${shareUrl}`);
      }).catch(() => {
        alert(`Brain shared! Share this link: ${shareUrl}`);
      });
    } catch (error) {
      console.error('Error sharing brain:', error);
      alert('Failed to share brain. Please try again.');
    }
  };

  // Filter contents based on selected type
  const filteredContents = filterType === "all" 
    ? contents 
    : contents.filter(content => content.type.toLowerCase() === filterType.toLowerCase());

  return (
    <>
      <div>
        <div><Sidebar onFilterChange={setFilterType} /></div>
        <div className='p-4 ml-72 min-h-screen bg-gray-100 border-2'>
          <CreateContentModal 
            Open={modalOpen} 
            onClose={() => setModalOpen(false)} 
          />
          
          <div className="flex justify-end gap-2 pb-4">
            <Button 
              onClick={() => setModalOpen(true)} 
              variant="primary" 
              text="Add content" 
              startIcon={<Plusicon />} 
            />
            
            <Button 
              onClick={handleShareBrain}
              variant="secondary" 
              text="Share Brain" 
              startIcon={<Shareicon />} 
            />
            
            <Button 
              onClick={logout} 
              variant="secondary" 
              text="Logout" 
            />
          </div>
          
          <div className="flex gap-2 flex-wrap">
            {filteredContents.map(({ _id, type, link, title }) => (
              <Card key={_id} _id={_id} title={title} type={type} link={link} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
