import React, {useEffect, useState} from "react";
import Button from '@elements/Button';
import Close from '@assets/Icone/icon-cross.png';


export default function RecommanderForm({active, setActive}){
    const [selected, setSelected] = useState(null);
    const handleRecommander = () =>{
        if(selected){
            if(selected == 0){
                sessionStorage.removeItem('idRecommanderAlert');
                setActive(false);
                return;
            }
            sessionStorage.setItem('idRecommanderAlert', selected);
            setActive(false);
        }  
    }    
    if(!active) return null;    return(
        <div className="fixed inset-0 bg-black bg-opacity-30 z-10 flex items-center justify-center">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col justify-center items-center gap-3 bg-white rounded-xl shadow-lg p-8 w-full max-w-[25rem] z-10">
                <div className="flex items-center justify-between w-full">
                    <h2>Ajouter aux recommandations</h2>
                    <img src={Close} alt="close this form" className="self-end hover:cursor-pointer hover:scale-110 w-7" onClick={()=>setActive(false)}/>
                </div>
                <div className="flex flex-col gap-3">
                    <input
                    type="number"
                    name="id"
                    placeholder="Product Id"
                    className="p-2 border-2 rounded-2xl text-black focus:outline-none focus:ring focus:ring-blue-500 bg-white w-full"
                    onChange={(e) => setSelected(e.target.value)}
                    required
                    />
                    <Button  btnTitle="Ajouter" btnHandler={handleRecommander}/>
                </div>
            </div>
        </div>
    )
}