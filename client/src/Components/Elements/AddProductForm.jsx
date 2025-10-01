import React, {useEffect, useState} from "react";
import Button from "@elements/Button";
import Select from 'react-select';
import Close from "@assets/Icone/icon-cross.png"


export default function AddProductForm({active, setActive, setRefresh}){
    const [data, setData] = useState({
        user: `/users/1`,
    });
    const [productInfo, setProductInfo] = useState({});
    const [salesmens, setSalesmens] = useState();
     const [available, setAvailable] = useState([
            {value: true, label: "Oui"},
            {value: false, label: "Non"}
        ])
    useEffect(()=>{
        try {
        fetch("http://127.0.0.1:8000/users?roles=ROLE_SELLER", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        })
          .then((res) => {
            return res.json();
          })
          .then((data) => {
            // console.log(data.member)
            const normalized = data.member.map((item) => ({
              value: "/users/" + item.id,              
              label: item.lastname + item.firstname,              
            }));
            setSalesmens(normalized);
          })
          .catch((err) => {
            console.log(err);
          });
      } catch (err) {
        console.log(err);
      }
    }, [])

    const handlerAddProduct =() =>{
         const preparedData = {
            ...data,             
            type: `/types/${data.type}`,
            create_at: new Date().toISOString(),  
            productInfo: productInfo,                     
        };
        console.log("prepData",preparedData)
        try{
            fetch("http://127.0.0.1:8000/products",{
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
                        console.error("❌ The API responded with an error:", responseData);
                        alert("❌ " + (responseData['hydra:description'] || 'Erroe'));
                        return;
                    }

                    alert("✅ Product was added successfully!");
                    setActive(false);                    
                    setData({});
                    setRefresh(prev => !prev);
                    })           

        }catch(err){
            console.log(err);
        }
    }
    useEffect(()=>{
        console.log("addPRod: ", salesmens)
    },[salesmens] )
    return(
        <div className="fixed inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center">
                <div                
                    className={`absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] bg-white rounded-xl shadow-lg p-8 w-full max-w-max z-10 
                            ${active ? "block" : "hidden"}`}                
                >
                <div
                    className="flex justify-between "
                >
                    <h2 className="text-xl font-bold text-center text-black mb-10">Ajouter un produit</h2>
                    <div
                        className="flex size-7 hover:cursor-pointer hover:bg-slate-100 hover:rounded-[50%]"
                        onClick={() => setActive(false)}
                    >
                        <img src={Close} alt="closs this form"/>
                    </div>
                </div>
                <div className="flex gap-6">
                    <div className="flex flex-col gap-1 w-[320px]">
                        <label>
                            Nom du produit:
                            <input           
                                className="w-full mb-3 p-2 border border-green-500 rounded-2xl bg-white"
                                type="text"
                                placeholder="Mon Livre"
                                onChange={(e) => setData({...data, name: e.target.value})}
                                required
                            />
                        </label>
                        <label>
                            Sélectionnez un type:
                            <select name="type"                
                                className="w-full mb-3 p-2 border border-green-500 rounded-2xl bg-white"
                                onChange={(e) => setData({...data, type: +(e.target.value)})}
                            >
                                <option value ="type" selected disabled>Type</option>
                                <option value='1'>Livre</option>
                                <option value="2">Manga</option>                        
                                <option value="4">Accessoires</option>                
                            </select>
                            </label>

                        <label>
                            Prix: 
                            <input
                                type="text"
                                placeholder="10€"           
                                className="w-full mb-3 p-2 border border-green-500 rounded-2xl bg-white"
                                onChange={(e) => setData({...data, price: parseFloat(e.target.value)})}
                                required
                            />
                        </label>
                        <label>
                            Stock:
                            <input
                                type="text"
                                placeholder="10"           
                                className="w-full mb-3 p-2 border border-green-500 rounded-2xl bg-white"
                                onChange={(e) => setData({...data, stock: parseFloat(e.target.value)})}
                                required
                            />
                        </label> 
                        <label>
                            Poids:  
                            <input
                                type="text"
                                placeholder="0.5"           
                                className="w-full mb-3 p-2 border border-green-500 rounded-2xl bg-white"
                                onChange={(e) => setProductInfo({...productInfo, weight: parseFloat(e.target.value)})}
                                required
                            />
                        </label>
                        <label>
                            Propriétaire:
                            <Select
                                    name="user"                        
                                    options={salesmens}       
                                    className="w-full mb-3 p-2 border border-green-500 rounded-2xl bg-white"                 
                                    onChange={(selectedOption) => { setData({...data, user: selectedOption.value})}}
                            />
                        </label> 
                        <label>
                            Disponible:
                            <Select
                                    name="available"                        
                                    options={available}       
                                    className="w-full mb-3 p-2 border border-green-500 rounded-2xl bg-white"                 
                                    onChange={(selectedOption) => { setData({...data, available: selectedOption.value})}}
                            />
                        </label>                         
                        </div>
                        {(data.type === 1 || data.type === 2) && (
                            <div 
                                className="flex flex-col flex-wrap gap-2 w-[300px]"
                            >
                                <h4 className="text-xl font-bold text-center text-black mb-10">More info</h4>
                                 <label>
                                    Description    
                                    <textarea
                                        placeholder="Description"           
                                        type="text"            
                                        className="w-full mb-3 p-2 border border-green-500 rounded-2xl bg-white"
                                        onChange={(e) => setProductInfo({...productInfo, bio: e.target.value})}
                                        required
                                    />                        
                                </label> 
                                <label >
                                    Taille:
                                    <input 
                                        type="text"
                                        placeholder="12*12"           
                                        className="w-full mb-3 p-2 border border-green-500 rounded-2xl bg-white"
                                        onChange={(e) => setProductInfo({...productInfo, size: e.target.value})}                                        
                                    />
                                </label>
                                <label >
                                    Auteur(e):
                                    <input 
                                        type="text"
                                        placeholder="Stiven King"           
                                        className="w-full mb-3 p-2 border border-green-500 rounded-2xl bg-white"
                                        onChange={(e) => setProductInfo({...productInfo, author: e.target.value})}                                        
                                    />
                                </label>
                                <label >
                                    Pages:
                                    <input 
                                        type="text"
                                        placeholder="250"           
                                        className="w-full mb-3 p-2 border border-green-500 rounded-2xl bg-white"
                                        onChange={(e) => setProductInfo({...productInfo, pages: e.target.value})}                                        
                                    />
                                </label>
                                <label >
                                    ISBN:
                                    <input 
                                        type="text"
                                        placeholder="123321"           
                                        className="w-full mb-3 p-2 border border-green-500 rounded-2xl bg-white"
                                        onChange={(e) => setProductInfo({...productInfo, ISBN: e.target.value})}                                        
                                    />
                                </label>
                                <label >
                                    Publié:
                                    <input 
                                        type="date"
                                        placeholder=""           
                                        className="w-full mb-3 p-2 border border-green-500 rounded-2xl bg-white"
                                        onChange={(e) => setProductInfo({...productInfo, published: e.target.value})}                                        
                                    />
                                </label>                                                              
                            </div>
                        )}
                            


                </div>
                <Button btnTitle="Ajouter un produit" btnHandler={handlerAddProduct}/>
            </div>
        </div>    
    )
}