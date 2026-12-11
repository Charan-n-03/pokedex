import ballLogo from "./assets/favicon.svg";
import logoText from "./assets/pokedex_logo.png";
import searchlogo from "./assets/search-logo.png";
import { useState } from "react";
import "./Header.css";

export default function Header(props) {
  const [logoVisibility, setLogo] = useState(true);
  function handleVisibilty() {
    setLogo((prev) => !prev);
    props.sideBar((prev) => !prev)
  }
  return (
    <div className="header">
      <div className="logo-box">
        {!logoVisibility ? (
            <img
            src={ballLogo}
            className="ball-logo logo"
            onClick={handleVisibilty}
            alt="logo"
            />
        ) : (
            <img
            src={searchlogo}
            className="search-logo logo"
            onClick={handleVisibilty}
            alt="searchlog"
            />
        )}
        <img src={logoText} className="logo-text" alt="logoText" />
      </div>
    </div>
  );
}
