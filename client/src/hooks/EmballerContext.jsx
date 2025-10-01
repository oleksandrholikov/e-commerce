import React, {createContext, useState, useEffect, useCallback} from "react";

export const EmballerContext = createContext(null);

export const EmballerProvider = ({children})=>{

    const [emballer, setEmballer] = useState([]);
    const [loading, setLoading] = useState(true);   
    const baseUrl = "http://127.0.0.1:8000/emballers";
    

    useEffect(()=>{
        fetch(baseUrl, {
            method:"GET",
            headers:{
                "Content-Type":"application/json",
            }
        })
        .then(res => res.json())
        .then(data => setEmballer(data.member))
        .catch(err => console.error(err))
        .finally(()=>setLoading(false))
    }, [])
    // CRUD

    const createEmballer = useCallback(async (data)=>{
        try{
            const res = await fetch(baseUrl, {
                method:"POST",
                headers: {
                    "Content-Type": "application/ld+json",
                    "Accept": "application/ld+json"
                },
                body:JSON.stringify(data)
            });
            if(!res.ok){
                throw new Error("Échec de la création de l'emballer");
            }
            const newEmballer = await res.json();
            setEmballer(prev=>[...prev, newEmballer])
            return newEmballer;

        } catch(err){
            console.error(err)
        }
    }, []);

    const updateEmballer = useCallback(async (id, data)=>{
        // console.log('id', id, 'data', data);
        try{
            const res = await fetch(`${baseUrl}/${id}`, {
                method:"PATCH",
                headers: {
                    "Content-Type": "application/merge-patch+json",
                    "Accept": "application/ld+json"
                },
                body:JSON.stringify(data)
            });
            if(!res.ok){
                throw new Error("Échec de la mise à jour de l'emballer");
            }
            const saved = await res.json();
            setEmballer(prev => prev.map(w =>(w.id === id ? saved : w)));
            return saved;                
        }catch(err){
            console.error(err)
        }
    },[])

    const deleteEmballer = useCallback(async (id)=>{
        try{
            const res = await fetch(`${baseUrl}/${id}`, {
                method:"DELETE",
                headers: {
                    "Content-Type": "application/ld+json",
                    "Accept": "application/ld+json"
                },
            });
            if(!res.ok){
                throw new Error("Échec de la suppression de l'emballer");
            }
            setEmballer(prev => prev.filter(w => w.id !== id));
                
        }catch(err){
            console.error(err);
        }
    })
    // useEffect(()=>{ console.log("em:", emballer)}, [emballer])
    return(
        <EmballerContext.Provider value={{ emballer, loading, createEmballer, updateEmballer, deleteEmballer  }}>
            {children}
        </EmballerContext.Provider>
    )
    
}