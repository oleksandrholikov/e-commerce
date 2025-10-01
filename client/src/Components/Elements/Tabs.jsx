import React, {useState, useEffect} from "react";

export default function Tabs({tabsList, onTabChange}){
    const [activeTab, setActiveTab] = useState(tabsList[0]);

    useEffect(() => {
        if (tabsList.length > 0) {
            setActiveTab(tabsList[0]);
            onTabChange(tabsList[0]);
        }
    }, [tabsList]);
    
    const handleClick = (tab) => {
        setActiveTab(tab);
        onTabChange(tab);
    }

    return (
        <div className="flex border-b border-gray-300">
        {tabsList.map((tab) => (
            <div
                key={tab}
                onClick={() => handleClick(tab)}
                className={`px-4 py-2 border-[2px]  rounded-t-[15px] font-bold hover:cursor-pointer 
                    ${activeTab === tab ? "bg-[#ff8614] text-white" : "bg-[#646ad8] text-white"}`}
            >
            {tab}
            </div>
        ))}
    </div>
  );
    
}