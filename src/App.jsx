import { useState } from "react";
import Header from "./Header";
import SideSearch from "./SideSearch";
import Display from './Display'
import './App.css'

export default function App() {
  const rand = Math.round(Math.random()*1025)
  const [selectedPoke,setSelectedPoke]=useState(rand)
  const [sidebar,setSideBar] = useState(false)
  return (<>
  <Header sideBar={setSideBar}/>
    <div className="app-layout">
      {sidebar && <SideSearch selectedPoke={setSelectedPoke}/>}
      <Display pokemonId={selectedPoke} onBlur={setSideBar}/>
    </div>
    </>
  );
}