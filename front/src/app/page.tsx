// 'use client'

import CardList from "@/components/CardList/CardList";
//import { Hamburger } from "lucide-react";
//import { useEffect, useState } from "react";


export default function Home() {
//EL CODIGO COMENTADO ES PARA LA EL RESPONSIVE
//  const [isMobile, setIsMobile] = useState(false)
 
    // const handleResize = () => {
    //  if(window.innerWidth < 720 ) {
   //     setIsMobile(true)
   //   } else {
   //     setIsMobile(false)
    //  }
   //  }

    // useEffect(() => {
    //  window.addEventListener("resize", handleResize)
    // })
  return (
//<div className="bg-neutral-400 w-1/2 xl:bg-neutral-100 xl:w-full">
//{
 // isMobile === true ? (<>SOY MOBILE </>) : (<> NO SOY MOBILE </>)
//}
//<h1>Content Resposive</h1>

//</div>
 
// <Landing />
 <CardList />
  );
}
