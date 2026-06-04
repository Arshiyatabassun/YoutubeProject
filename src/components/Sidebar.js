
import React from "react";
const Sidebar =()=>{
    return <div className=" p-5 shadow-lg col-span-2 w-48">
        <h1>Sidebar</h1>
        <ul>
            <li>Home</li>
            <li>Shorts</li>
            <li>Subscription</li>
            <li>You</li>
        </ul>
        <h1 className="font-bold pt-5">Subscription</h1>
        <ul>
        <li>Music</li>
        <li>sports</li>
        <li>Gaming</li>
        <li>videos</li>
        </ul>
        
        <h1 className="font-bold pt-5">Watch Later</h1>
        <ul>
        <li>Music</li>
        <li>sports</li>
        <li>Gaming</li>
        <li>videos</li>
        </ul>
        </div>
    
}

export default Sidebar;