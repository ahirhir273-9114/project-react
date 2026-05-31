import React, { useState } from 'react'
import './Side.css';
import Nav from './Nav';
import { ImCross } from "react-icons/im";
import { motion } from 'framer-motion';
import vid from './Video Project 7.mp4'
import { NavLink } from 'react-router-dom';

function Side() {
    const [si, setsi] = useState(false)
    function click() {
        setsi(!si)
        
    }
    return (
        <div className='Side'>
            {/* <Nav si={click} b={si} /> */}
            <div className='vi'>
                <video autoPlay muted loop>
                    <source src={vid}></source>
                </video>
            </div>
            <div className='txt'>
                <Nav si={click} b={si} />
            </div>
            <motion.div className='me' animate={si ? { x: 0} : { x: -385}} transition={{duration:2}}>
                <div className='cros'>
                    <h1 onClick={click}><ImCross /></h1>
                </div>
                <div className='list'>
                    <NavLink to={"/car"}style={{textDecoration:"none",color:"white"}}><h2>CAR'S</h2></NavLink>
                    <NavLink to={"/car2"}style={{textDecoration:"none",color:"white"}}><h2>CAR'S 2</h2></NavLink>
                    <NavLink to={"/car3"}style={{textDecoration:"none",color:"white"}}><h2>CAR'S 3</h2></NavLink>
                    <h2>CHARATER'S</h2>
                    {/* <h2><a href='https://www.hotstar.com/in/movies/cars/1260017229' target='blank' style={{textDecoration:"none"}}>WATCH NOW</a></h2> */}
                    <h2><a href='https://www.hotstar.com/in/explore?search_query=cars'target='blank' style={{textDecoration:"none"}}>WATCH NOW</a></h2>
                </div>
            </motion.div>
        </div>
    );
}

export default Side;

