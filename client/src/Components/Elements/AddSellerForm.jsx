import React, {useEffect, useState} from "react";
import Button from "@elements/Button";
import Close from "@assets/Icone/icon-cross.png"

export default function AddSellerForm({active, setActive, setRefresh}){
    const [data, setData] = useState({
        roles: ["ROLE_SELLER"],
        date_of_creation: new Date().toISOString()
    });
        
    
        const handlerAddUsers =() =>{           
            try{
            fetch("http://127.0.0.1:8000/admin/register",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(data),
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

                    alert("✅ Le vendeur a été ajouté avec succès !");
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
                    <h2 className="text-xl font-bold text-center text-black mb-10">Ajouter un nouveau Vendeur</h2>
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
                        name="firstname"
                        placeholder="Prénom"
                        onChange={(e) => setData({...data, firstname: e.target.value})}
                        className="w-full mb-3 p-2 text-black  border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                        required
                    />
                    <input
                        type="text"
                        name="lastname"
                        placeholder="Nom"
                        onChange={(e) => setData({...data, lastname: e.target.value})}
                        className="w-full mb-3 p-2 text-black  border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                        required
                    />
                    <input
                        type="text"
                        name="username"
                        placeholder="Nom d'utilisateur" 
                        onChange={(e) => setData({...data, username: e.target.value})}                        
                        className="w-full mb-3 p-2 text-black  border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        onChange={(e) => setData({...data, email: e.target.value})}
                        className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                        required
                    /> 
                    <Button btnTitle="Ajouter un nouveau vendeur" btnHandler={handlerAddUsers}/>                   
                </div>
            </div>                
        </div>
    )
}