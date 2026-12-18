
import React, {useState} from "react";
import Navbar from "./components/Navbar.jsx"
import LeftPanel from "./components/LeftPanel.jsx"
import RightPanel from "./components/RightPanel.jsx"
import Footer from "./components/Footer.jsx"
import Auth from "./components/Auth.jsx"



import {
  Sparkles,
  UploadCloud,
  FileText,
  File,
  Send,
  Trash2,
  Plus,
  Bot,
  User,
  Paperclip,
  MessageSquare,
} from "lucide-react";





function App() {
  const[regsiter, setRegister]=useState(false)

  const documents = [
    { id: 1, name: "Company-Policy.pdf", size: "2.4 MB", status: "Ready" },
    { id: 2, name: "Research-Paper.pdf", size: "1.8 MB", status: "Ready" },
  ];

  return (
    <>
    {regsiter ? 
      (<Auth />) : (
        <div className="flex h-screen w-full flex-col overflow-hidden bg-[#090909] text-white">

      <Navbar />

      {/* Split Workspace */}
      <main className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-2">

        <LeftPanel documents={documents}/>
        <RightPanel />

    
      </main>
      <Footer />
    </div>
      )
    }
    
  </>  
  );
  
}

export default App;
