import './Nav.css';
import { TiThMenu } from "react-icons/ti";
import { TbNumber95Small } from "react-icons/tb";
import { NavLink } from 'react-router-dom';
function Nav({si,b}) {
  return (
    <div className='Nav'>
      <nav>
        <ul>
            <li style={b?{opacity:0}:{opacity:1}} onClick={si}><TiThMenu /></li>
        </ul>
        <ul>
            <NavLink to={"/"}style={{textDecoration:"none",color:"white"}}><li>HOME</li></NavLink>
            <NavLink to={"/about"}style={{textDecoration:"none",color:"white"}}><li>ABOUT</li></NavLink>
            <NavLink to={"/team"}style={{textDecoration:"none",color:"white"}}><li>TEAM</li></NavLink>
            <li><TbNumber95Small /></li>
        </ul>
      </nav>

    </div>
  );
}

export default Nav;