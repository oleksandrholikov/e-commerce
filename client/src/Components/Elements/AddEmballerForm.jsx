import React, {useEffect, useState, useContext} from "react";
import { EmballerContext } from '@hooks/EmballerContext';
import Button from "@elements/Button";
import Close from "@assets/Icone/icon-cross.png"


export default function AddEmballer({active, setActive, setRefresh}){
    const {createEmballer} = useContext(EmballerContext);
    const [data, setData] = useState({
        available: true
    });

    const handlerAddEmballer =() =>{
        createEmballer(data)
        setActive(false);                    
        setData({});
        setRefresh(prev => !prev);
    }


    return(
            <div className="fixed inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center">
                <div                
                    className={`absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] bg-white rounded-xl shadow-lg p-8 w-full max-w-sm z-10 
                                ${active ? "block" : "hidden"}`}                
                >
                    <div
                        className="flex justify-between "
                    >
                        <h2 className="text-xl font-bold text-center text-black mb-10">Ajouter un Emballer</h2>
                        <div
                            className="flex size-7 hover:cursor-pointer  hover:bg-slate-100 hover:rounded-[50%]"
                            onClick={() => setActive(false)}
                        >
                            <img src={Close} alt="closs this form"/>
                        </div>
                    </div>
                    <div>
                        <input
                            type="text"
                            name="name"
                            placeholder="Nom d'emaller"
                            onChange={(e) => setData({...data, name: e.target.value})}
                            className="w-full mb-3 p-2 text-black  border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                            required
                        />
                        <input
                            type="number"
                            name="price"
                            placeholder="Prix"
                            onChange={(e) => setData({...data, price: parseFloat(e.target.value)})}
                            className="w-full mb-3 p-2 text-black  border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                        />
                        <input
                            type="date"
                            name="start_date"
                            placeholder="Date de début (mois et jour)" 
                            onChange={(e) => setData({...data, start_date: e.target.value})}                        
                            className="w-full mb-3 p-2 text-black  border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                        />
                        <input
                            type="date"
                            name="end_date"
                            placeholder="Date de fin (mois et jour)"
                            onChange={(e) => setData({...data, end_date : e.target.value})}
                            className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                        /> 
                        <input
                            type="number"
                            name="limit_price"
                            placeholder="Limite de prix"
                            onChange={(e) => setData({...data, limit_price : parseFloat(e.target.value)})}
                            className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                        />
                        <label>
                            Disponible
                            <select name="available" onChange={(e) => setData({...data, available: e.target.value === "true"})}>
                                <option value="true" selected>Oui</option>
                                <option value="false">Non</option>
                            </select>    
                        </label> 
                        <Button btnTitle="Ajouter un nouveau Emballer" btnHandler={handlerAddEmballer}/>                   
                    </div>
                </div>                
            </div>
        )
}