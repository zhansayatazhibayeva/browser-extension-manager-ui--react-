import logo from "../assets/images/logo.svg";
import iconsun from "../assets/images/icon-sun.svg";
import "./Header.css";
export function Header() {
  return (
    <header>
      <img src={logo} />

      <img src={iconsun}></img>
    </header>
  );
}
