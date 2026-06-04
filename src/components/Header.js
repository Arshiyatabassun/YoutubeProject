import React from "react";
const Header = ()=>{
    return <div className="grid grid-flow-col p-5  shadow-lg">
    <div className="flex col-span-1">
        
        <img className="h-12" alt="handburger" src="https://icons.veryicon.com/png/o/miscellaneous/linear-icon-45/hamburger-menu-4.png" />
        <img   className="h-12 mx-2" alt="youtube-logo" src="https://cdn.creazilla.com/icons/7911227/youtube-icon-lg.png"/>
    </div>
    <div className="col-span-10 px-10">
        <input  className="w-1/2 p-2 border  border-gray-400 rounded-l-full" placeholder="search" type="text"/>
        <button className="border bg-gray border-gray-200 py-2 px-5 rounded-r-full">🔍</button>
    </div>
    <div className="col-span-1">
<img alt="user-icon"className="h-8" src="https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png"/>
    </div>
    </div>

  
    
    
}

export default Header;