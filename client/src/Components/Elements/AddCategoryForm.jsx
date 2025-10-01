import React, {useEffect, useState} from "react";
import Button from "@elements/Button";
import Close from "@assets/Icone/icon-cross.png"


export default function AddCategoryForm({active, setActive, setRefresh}){
    const [data, setData] = useState({});
    

    const handlerAddCategory =() =>{
         const preparedData = {
            ...data,

        };
        // console.log(preparedData)
        try{
            fetch("http://127.0.0.1:8000/categories",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(preparedData),
            })
            .then(async (res) => {
                    const responseData = await res.json();
                    if (!res.ok) {
                console.error("❌ API Error:", responseData);

                if (responseData.violations) {                    
                    const messages = responseData.violations.map(v => `${v.propertyPath}: ${v.message}`).join('\n');
                    alert("Validation Error:\n" + messages);
                } else if (responseData['hydra:description']) {                   
                    alert(responseData['hydra:description']);
                } else {
                    alert("Unknown Error");
                }

                return;
            }

                    alert("✅ Category was added successfully!");
                    setActive(false);                    
                    setData({});
                    setRefresh(prev => !prev);
                    })           

        }catch(err){
            console.log(err);
        }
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
                    <h2 className="text-xl font-bold text-center text-black mb-10">Ajouter une Catégorie</h2>
                    <div
                        className="flex size-7 hover:cursor-pointer  hover:bg-slate-100 hover:rounded-[50%]"
                        onClick={() => setActive(false)}
                    >
                        <img src={Close} alt="closs this form"/>
                    </div>
                </div>

                <div >
                <input           
                    className="w-full mb-3 p-2 border border-green-500 rounded-2xl bg-white"
                    type="text"
                    placeholder="Nom du produit"
                    onChange={(e) => setData({...data, name: e.target.value})}
                    required
                />                                  
                </div>
                <Button btnTitle="Ajouter une catégorie" btnHandler={handlerAddCategory}/>
            </div>
        </div>    
    )
}