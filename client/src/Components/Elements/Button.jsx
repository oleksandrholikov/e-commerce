import React from "react";

export default function Button ({btnTitle, btnHandler}){
    return(
        <>
        <button 
        className="w-[320px] h-[40px] text-[#ffffff] bg-[#646ad8] hover:bg-[#ff8614] rounded-[20px] text-center text-[20px] duration-500 ease-in-out border-[2px] border-transparent  hover:cursor-pointer"
        onClick={btnHandler}>{btnTitle}</button>
        </>
    )
}