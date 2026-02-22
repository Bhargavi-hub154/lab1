import React ,{useState} from "react";
import ProfileCard from "./components/ProfileCard";
import "./App.css";
import StatusPanel from "./components/StatusPanel";

function App(){
  const [status , setStatus] = useState("Active");
   return(
    <div>
      <h2>Profile card</h2>

      <ProfileCard
      name="Bhargavi"
      role="Student"
      email="bhargavi@email.com"
      location="Andhra Pradesh"
      course="BTech CSE "
      joined="2025"
/>


      <StatusPanel status = {status} setStatus = {setStatus}/>

    </div>

  );
}
export default App;