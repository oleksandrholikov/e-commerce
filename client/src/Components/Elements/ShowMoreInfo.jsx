import React, {useState, useEffect} from 'react';


//ICONS && IMAGES
import Close from "@assets/Icone/icon-cross.png";
import Export from "@assets/Icone/icon-export.png";


export default function ShowMoreInfo ({moreInfo, setMoreInfo}){
    const [user, setUser] = useState({});
    const [loading, setLoading] = useState(true);
    const baseUrl = `http://127.0.0.1:8000/users/${moreInfo.id}`;    
    useEffect(()=>{
        if(!moreInfo.id) return;
        setLoading(true);
        fetch(`http://127.0.0.1:8000/users/${moreInfo.id}`, {
            method:"GET",
            headers:{
                "Content-Type":"application/json",
            }
        })
        .then(res => res.json())
        .then(data => setUser(data))
        .catch(err => console.error(err))
        .finally(()=>setLoading(false))
    }, [moreInfo.id]);

    const downloadUserExcel = (id)=>{
          fetch(`http://127.0.0.1:8000/users/${id}/export`)
        .then(res => res.blob())
        .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `user_${id}.xlsx`;
        a.click();
        window.URL.revokeObjectURL(url);
    });
    }
    // useEffect(()=>{
    //     console.log('moreInfo:', user)
    // }, [user])

    if (loading && moreInfo.showMore) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center">
            <div className="bg-white p-6 rounded-xl shadow-lg">
                <p>Chargement des données utilisateur...</p>
            </div>
            </div>
        );
        }

   if(!moreInfo.showMore) return null;
    return(
        <div className="fixed inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-lg p-8 w-full max-w-4xl z-10">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-black">Plus d'informations sur <i>{user.firstname + " " + user.lastname || "Nom d'utilisateur"}</i></h2>
                    <div 
                        className='flex gap-2'
                    >
                        <div
                            className="flex size-7 hover:cursor-pointer hover:bg-slate-100 hover:rounded-full"
                            onClick={() => {downloadUserExcel(user.id);
                                setMoreInfo({id: null, showMore: false});
                            }}>
                            <img src={Export} alt="Export this form" title='Exporter ce formulaire'/>        
                        </div>
                        <div
                            className="flex size-7 hover:cursor-pointer hover:bg-slate-100 hover:rounded-full"
                            onClick={() => {setMoreInfo({id: null, showMore: false});}}
                        >
                        <img src={Close} alt="close this form" title='Fermer ce formulaire' />
                        </div>

                    </div>
                </div>
                   {/* User info section */}
                    <p><strong>Nom d'utilisateur:</strong> {user.username}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Date de naissance:</strong> {user.birthday?.slice(0, 10) ?? "N/A"}</p>
                    <p><strong>Roles:</strong> {user.roles.join(", ")}</p>

                    <h3 className="mt-4 font-semibold">Address</h3>
                    {user.userAddress ? (
                        <p>{user.userAddress.address}, {user.userAddress.city}, {user.userAddress.country} {user.userAddress.zipcode}</p>
                    ):(
                        <p>Aucune adresse pour cet utilisateur.</p>
                    )}
            
                    {/* Products section */}
                        {(user.roles[0] === "ROLE_SELLER" && (user.products && user.products.length > 0)) ? (
                        <div className="mb-6">
                            <h3 className="text-xl font-semibold mb-2">Produits ajoutés:</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-80 overflow-y-scroll">
                            {user.products.map(product => (
                                <div key={product.id} className="border rounded p-3 shadow">
                                <p className="font-semibold">{product.name}</p>
                                <p>Prix: ${product.price}</p>
                                <p>Stock: {product.stock ?? "N/A"}</p>
                                <p>Disponible: {product.available ? "Yes" : "No"}</p>
                                <p>Notes: {product.rating}</p>
                                <p>Vues: {product.views}</p>
                                </div>
                            ))}
                            </div>
                        </div>
                        ) : (
                        <p className="mb-6 text-gray-500">Ce utilisateur n'a pas de produits.</p>
                        )}

                        {/* Orders section */}
                        <div>
                        <h3 className="text-xl font-semibold mb-2">Commandes</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4  overflow-y-scroll" >

                        </div>
                        {user.orders && user.orders.length > 0 ? (
                            <ul className="list-disc list-inside">
                            {user.orders.map(order => (
                                <li key={order}>{order}</li>
                            ))}
                            </ul>
                        ) : (
                            <p className="text-gray-500">Aucune commande pour cet utilisateur.</p>
                        )}
                        </div>

            </div>
        </div>
    )
}