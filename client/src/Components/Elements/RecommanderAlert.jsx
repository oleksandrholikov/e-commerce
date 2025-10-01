import React, {use, useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import Close from '@assets/Icone/icon-cross.png';
import Top from '@assets/Icone/icon-top.png';
import Reccom from '@assets/Icone/icon-recom.png';

export default function RecommanderAlert({showAlert, setShowAlert}){
    const [idRecommanderAlert, setIdRecommanderAlert] = useState(null);   
    const [product, setProduct] = useState({}); 
    const navigate = useNavigate();
    const [loading, setLoding] = useState(true);
    // const [showAlert, setShowAlert] = useState(false);
    // useEffect(()=>{
    //     setIdRecommanderAlert(2);
    // },[])
    useEffect(()=>{
        const idRec = sessionStorage.getItem('idRecommanderAlert');
        if(idRec){
            setIdRecommanderAlert(idRec);
        }
    },[])
    useEffect(()=>{
        if(idRecommanderAlert){           
            fetch(`http://localhost:8000/products/${idRecommanderAlert}`,{
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            })
            .then((res) => res.json())
            .then((data) => {               
                setProduct(data);

            })
            .finally(() => setLoding(false))
            .catch((err) => console.error(err));  
            

        }
    },[idRecommanderAlert])
    // useEffect(()=>{
    //     const img = product?.images?.[0]?.image;
    //         if (img) {
    //             console.log(img);
    //         }
    // }, [product])    
    if(!loading && showAlert && idRecommanderAlert)
        return(
        <div className="fixed inset-0 bg-black bg-opacity-30 z-10 flex items-center justify-center">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col bg-white rounded-xl shadow-lg p-8 w-full max-w-xl z-10">                
                <img src={Close} alt="close this form" className="self-end hover:cursor-pointer hover:scale-110" onClick={()=>setShowAlert(false)}/>
                <div className="flex flex-col justify-between items-center gap-5 mb-6">
                    <h3 className="font-bold text-xl text-center">{product.name} 
                        <span className="text-yellow-500 mr-2">
                            <i className="fa-solid fa-star text-xl" />
                        </span>
                    <span className="text-gray-700 font-medium">
                      {product.rating}/5
                    </span>
                    </h3>
                    <div className="max-w-[80%] hover:cursor-pointer hover:scale-105 hover:shadow-md duration-400">
                        <img src={product.images[0].image} alt={product.name} onClick={()=>{
                            navigate(`/product_infos/${idRecommanderAlert}`)
                        }}/>
                    </div>
                </div>
                <div className="absolute animate-ping-slow top-0 left-0 max-w-[150px]">
                    <img src={Reccom} alt="Icon best seller" className="w-full"/>
                </div>
            </div>
        </div>
        )

}