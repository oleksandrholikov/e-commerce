import React, {useCallback, useContext, useEffect, useState} from "react"

export default function Btn({title, handler, disabled, icon = ""}){
    return(

        <button type="submit" onClick={handler}
        disabled={disabled}
        className="mx-auto flex items-center mt-3 px-6 py-3 
                bg-bdPurple hover:bg-bdOrange text-white font-medium 
                rounded-full transition-colors duration-300
                disabled:cursor-not-allowed disabled:bg-[#d6d8ff]"
        >
            {icon.trim().length > 0 &&
                <i className={icon}></i>
            }
            <span className="px-2">&nbsp;{title}&nbsp;</span>
        </button>
        
    )
}