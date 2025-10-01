import { useEffect, useState } from "react";
import  { Button } from "../components/Button";
import  { Card } from "../components/Card";
import { Sidebar } from "../components/Sidebar";
import { CreateContentModal } from "../CreateContentModal";
import { Plusicon } from "../icons/Plusicon";
import { Shareicon } from "../icons/Shareicon";
import { useContent } from "../hooks/useContent";
import axios from "axios";
import { BACKEND_URL } from "../config";


export function Dashboard() {

  const [modalOpen,setModalOpen]=useState(false);
  const {contents,refresh}=useContent();

  useEffect(()=>{
    refresh();
  },[modalOpen])
  return (
    <>
    <div>
      <div><Sidebar/></div>
    <div className='p-4 ml-72 min-h-screen bg-gray-100 border-2'>
      <CreateContentModal Open={modalOpen} onClose={()=>{
        setModalOpen(false);
      }}/>
      <div className="flex justify-end gap-2 pb-4">
        <Button onClick={()=>
          setModalOpen(true)
        } variant="primary" text="Add content" startIcon={<Plusicon/>}></Button>
      <Button onClick={async()=>{
       const response= await axios.post(`${BACKEND_URL}/api/v1/brain/share/`,{
          share:true
        },{
          headers:{
            "Authorization":localStorage.getItem("token")
          }
        });
        const shareUrl=`http://localhost:5173/share/${response.data.hash}` 
      }} variant="secondary" text="Share Brain" startIcon={<Shareicon/>}></Button>
      </div><div className="flex gap-2 flex-wrap">
  {contents.map(({ _id, type, link, title }) =>
    <Card key={_id} title={title} type={type} link={link} />
  )}
</div>

    </div>

    </div>
    </>
  )
}