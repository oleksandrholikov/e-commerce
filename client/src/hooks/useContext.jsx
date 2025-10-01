import React, {createContext, useState, useEffect, useCallback} from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({children})=>{

    const [userId, setUserId] = useState(()=>sessionStorage.getItem('userId'));
    const [user, setUser] = useState({});
    const [loading, setLoading] = useState(!!userId);
    const [favorites, setFavorites] = useState([]);
    // const savedEmballer = sessionStorage.getItem("emballer");
    // const [emballer, setEmballer] = useState(
    //     savedEmballer
    //         ? { 
    //             ...JSON.parse(savedEmballer), 
    //             price: Number(JSON.parse(savedEmballer).price) 
    //         }
    //         : { name: "saison", price: 2, available: true }
    //     );
    // useEffect(() => {
    //     sessionStorage.setItem("emballer", JSON.stringify(emballer));
    // }, [emballer]);
    
    useEffect(()=>{
        if(!userId){
            setUser({});
            return;
        }

        setLoading(true);

        fetch(`http://127.0.0.1:8000/users/${userId}`,{
            method:"GET",
            headers:{
                "Content-Type":"application/json",
            }
        })
        .then((res)=>{
            if (!res.ok) {
                throw new Error("User not found");
            }
            return res.json();
        })
        .then((data)=>{            
            setUser(data);
        })
        .catch((err)=>{
            console.error("Error fetching user:", err);
            sessionStorage.removeItem("userId");
            setUserId(null);
            setUser({});
        })
        .finally(()=>{
            setLoading(false)
        })
    }, [userId])

    useEffect(()=>{
        if(!userId){            
            return;
        }
        setLoading(true);
        
        fetch(`http://127.0.0.1:8000/favorites?user.id=${userId}`, {
            method:"GET",
            headers:{
                "Content-Type":"application/json",
            }                
        })
        .then((res)=>{
            if (!res.ok) {
                throw new Error("Favorites not found");
            }
            return res.json();
        })
        .then((data)=>{            
            setFavorites(data.member);

        })
        .catch((err)=>{
            console.error("Error fetching favorites:", err);

        })
        .finally(()=>{
            console.log("favorites:", favorites);
            setLoading(false)
        })
        
    }, [user])
    const userLogIn = useCallback((userId)=>{
            if(!userId) return;
            sessionStorage.setItem('userId', userId);
            setUserId(userId);
        },[])
        
        
    const userUpToDate = useCallback(async (data) => {
    if (!userId) return;
    setLoading(true);
    try {
        const res = await fetch('http://127.0.0.1:8000/my-account', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                ...data,
                id: userId
            })
        });

        let result;
        if (res.ok) {
            result = await res.json();
            setUser(prev => ({ ...prev, ...data }));
        } else {
            const text = await res.text(); 
            console.error("Server error:", text);
        } 

    } catch (err) {
        console.error("Error updating user:", err);
    } finally {
        setLoading(false);
    }
}, [userId]);
 
    const userLogOut = useCallback(()=>{
        sessionStorage.removeItem('userId');
        sessionStorage.removeItem("user");
        setUserId(null);
        setUser({});
    }, [])

    const addFavorite = useCallback(async (productId) => {
    if (!userId) return;

    try {
        const res = await fetch(`http://127.0.0.1:8000/favorites`, {
        method: "POST",
        headers: {
            "Content-Type": "application/ld+json",
            "Accept": "application/ld+json"
        },
        body: JSON.stringify({
            user: `/users/${userId}`,
            product: `/products/${productId}`
        }),
        });

        if (!res.ok) throw new Error("Failed to add favorite");

        const newFav = await res.json();

        // додаємо в state
        setFavorites((prev) => [...prev, newFav]);
    } catch (err) {
        console.error("Error adding favorite:", err);
    }
    }, [userId]);

    const removeFavorite = useCallback(async (favoriteId) => {
    try {
        const res = await fetch(`http://127.0.0.1:8000/favorites/${favoriteId}`, {
        method: "DELETE",
        });

        if (res.ok) {
        setFavorites((prev) => prev.filter((f) => f.id !== favoriteId));
        }
    } catch (err) {
        console.error("Error removing favorite:", err);
    }
    }, []);



    return(
        <AuthContext.Provider value={{ user, loading, userLogIn, userLogOut, userUpToDate, favorites, addFavorite, removeFavorite }}>
            {children}
        </AuthContext.Provider>
    )
    
}