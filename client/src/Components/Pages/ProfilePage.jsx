import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "@hooks/useContext";
import LogOut from "@assets/Icone/icon-logout.png";
import Logo from "@assets/Images/testLogo.png";
import UserDashBoard from "@elements/UserDashboard";
import SallerDashboard from "@elements/SallerDashboard";
import AdminDashboard from "@elements/AdminDashboard";
import SkeletonProfile from "../Elements/SkeletonProfile.jsx";

export function ProfilePage() {
  const { user, loading, userLogOut } = useContext(AuthContext);
  const [information, setInformation] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
            // <SkeletonProfile />;

  //   if (loading) {
  //     return;
  //   }

    setInformation({
      username: user.username,
      email: user.email,
      role: user.roles[0],
    });

    const[products, setProducts]= useState();
    const [iconRole, setIconRole] = useState(UserIcon);
    const [type, setType] = useState("Products");
    const [users, setUsers] = useState();
    const [salesmens, setSalesmens] = useState();
    const [category, setCategory] = useState();
    const [tabsList, setTabsList] = useState([]);
    const [search, setSerch] = useState("");
    const [refresh, setRefresh] = useState(false);
    const [active, setActive] = useState(false);
    const [addRec, setAddRec] = useState(false);    
    const [edit, setEdit] = useState({
        edit: false,
        id: null,
        type: null
    });
    const dataMap = {
        Products: products,
        Users: users,
        Salesmens: salesmens,
        Category: category,         
    };
    useEffect(()=>{
        if(loading){
            return;
        }
        setInformation({
            username: user.username,
            email: user.email,
            role: user.roles[0],
        })

    },[])
    useEffect(() =>{
        switch(information.role){
        case "ROLE_ADMIN":
            setIconRole(AdminIcon);
            setTabsList(["Products", "Users", "Salesmens", "Category", "Statistics"]);
            break;
        case "ROLE_SALESMAN":
            setIconRole(SalesmanIcon);
            setTabsList(["Products", "Orders", "Favorites"]);
            break;
        default:
            setIconRole(UserIcon);
            setTabsList(["Orders", "Favorites"]);
    }
    }, [information.role])

    useEffect(()=>{
        if(type === "Products"){
            try{
                fetch("http://127.0.0.1:8000/products?populate=type,user",{
                    method:"GET",
                    headers:{
                        "Content-Type":"application/json",
                    }
                })
                .then((res)=>{
                    return res.json();
                })
                .then((data)=>{
                    const normalized = data.member.map((item) => ({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        rating: item.rating,
                        views: item.views,
                        owner: item.user?.username ?? "unknown",
                        type: item.type?.name ?? "unknown",
                        date: item.create_at?.slice(0, 10) ?? "N/A",
                        stock: item.stock,
                        available: item.available ? "Oui": "Non",
                        // original: item, 
                    }));
                    setProducts(normalized);                
                })
                .catch((err)=>{
                    console.log(err);
                })
            }catch(err){
                console.log(err);
            }
        }        
    },[type, refresh])
    useEffect(()=>{
        if(type === "Users"){
            try{
                fetch("http://127.0.0.1:8000/users?roles=ROLE_USER",{
                    method:"GET",
                    headers:{
                        "Content-Type":"application/json",
                    }
                })
                .then((res)=>{
                    return res.json();
                })
                .then((data)=>{
                    // console.log("useEffect:", data.member)
                    const normalized = data.member.map((item) =>({
                        id: item.id,
                        FirstName: item.firstname,
                        LastName: item.lastname,
                        Email: item.email,
                        Data: item.date_of_creation?.slice(0, 10) ?? "N/A",                        
                        LastLogin: item.last_login?.slice(0, 10) ?? "N/A",                    
                    }))
                    setUsers(normalized);
                })
                .catch((err)=>{
                    console.log(err);
                })
            }catch(err){
                console.log(err);
            }            
        }

    }, [type, refresh])
    useEffect(()=>{
        if(type === "Salesmens"){
            try{
                fetch("http://127.0.0.1:8000/users?roles=ROLE_SELLER",{
                    method:"GET",
                    headers:{
                        "Content-Type":"application/json",
                    }
                })
                .then((res)=>{
                    return res.json();
                })
                .then((data)=>{
                    // console.log(data.member)
                    const normalized = data.member.map((item) =>({
                        id: item.id,
                        FirstName: item.firstname,
                        LastName: item.lastname,
                        Email: item.email,
                        Data: item.date_of_creation?.slice(0, 10) ?? "N/A",                        
                        LastLogin: item.last_login?.slice(0, 10) ?? "N/A",                    
                    }))
                    setSalesmens(normalized);
                })
                .catch((err)=>{
                    console.log(err);
                })
            }catch(err){
                console.log(err);
            }            
        }

    }, [type,refresh])
    useEffect(()=>{
        if (type === "Category"){
            try{
                fetch("http://127.0.0.1:8000/categories",{
                    method:"GET",
                    headers:{
                        "Content-Type":"application/json",
                    }
                
                })
                .then((res)=>{
                    return res.json();
                })
                .then((data)=>{
                    // console.log(data.member)
                    const normalized = data.member.map((item) =>({
                        id: item.id,
                        Name: item.name,
                    }))
                    setCategory(normalized);
                })                
            }catch(err){
                console.log(err);
            }
        }
    },[type,refresh])

    const handleDelete = (id) =>{
        let key = "";
        if(type === "Products"){
            key = "products"
        }
        if(type === "Users" || type === "Salesmens"){
            key = "users"
        }
        if(type === "Category"){
            key = "categories"
        }
        // console.log(key)
        if (!confirm("Êtes-vous sûr de vouloir supprimer cet élément ?")){
            return;
        }
        try{
            fetch(`http://127.0.0.1:8000/${key}/${id}`,{
                method:"DELETE",
                headers:{
                    "Content-Type":"application/json",
                }
            })
            .then((res)=>{
                if(res.ok){
                    alert(`Element with id ${id} has been deleted successfully from ${type}`);
                    setRefresh(prev => !prev);
                }
            })
            
        }catch(err){

        }
    }

    const handleEdit = (id) =>{    
           let key = "";
        if(type === "Products"){
            key = "products"
        }
        if(type === "Users" || type === "Salesmens"){
            key = "users"
        }
        if(type === "Category"){
            key = "categories"
        }
        setEdit({
            edit: true,
            id: id,
            type: key,
        })
               
    }
    const handleRecommander = () =>{        
        setAddRec(true);
    }
    const clickButton = function(){
        console.log('click');
    }

    if(edit.edit){
        return(
            <EditForm data={edit} setEdit={setEdit} setRefresh={setRefresh}/>
        )
    }
    console.log('info:', information)
    return (
        <div className="flex flex-col min-h-screen ">           
            <div className="w-full justify-self-end">
                <Navbar />
            </div>            
            {/* Основна частина */}
                <div className="flex-1 flex-col p-12 gap-3">
                {/* Profile info */}
                    { information.role !== "ROLE_ADMIN" && (
                        <div className="flex flex-col gap-6 max-w-96">
                    {/* Image */}
                        <div className="w-[402px] h-[292px] flex items-center justify-center">
                        <img 
                        src={ProfileImg} 
                        alt="My profile image"
                        className="w-full h-full object-contain"/>
                        </div>

                        {/* Info-Block */}
                        <div className="flex-1 flex-col gap-2 bg-white ">
                            <div
                            className="flex flex-col text-[#000] items-center justify-between gap-2 p-4"
                            >
                                <div
                                    className="flex items-center gap-2 justify-self-start "
                                >
                                    <div className=" w-[40px] h-[40px]">
                                        <img src = {iconRole} alt= "icon Role"/>
                                    </div>
                                    <h2
                                        className="justify-self-start text-2xl font-bold text-center"
                                    >
                                        Personal Information
                                    </h2>


                                </div>
                                <Button btnTitle="Edit" btnHandler={clickButton}/>
                            </div>
                            <div></div>
                        </div>
                    </div>
                    )}
                    {information.role === "ROLE_ADMIN" && (
                        <div className="flex gap-3 w-full my-[0.5rem]">
                            <Button btnTitle="Ajouter aux recommandations" btnHandler={handleRecommander}/>
                        </div>
                    )}
                {/* Main-blok+statistika */}
                <div className="flex flex-col bg-white p-4 gap-4 w-full">
                    {/* Tabs */}
                    <TabsMenu tabsList={tabsList} onTabChange={setType}/>
                    {/* Search+ add */}
                    <div className="flex items-center gap-2">
                        <div className="flex-1 h-12 relative" >
                            {/* SearchBar */}
                            <input
                                className="w-full bg-gray-100 rounded-3xl focus:border-[#00DB91] focus:outline-none p-2 text-[#000] border-[2px]"
                                placeholder="Search"
                                onChange={(e) => setSerch(e.target.value)}
                            />
                            <img 
                                className="absolute right-2 top-1 hover:cursor-pointer hover:right-2.5" 
                                src={IconSearch} alt="search icon"/>
                            </div> 
                        <div className="w-10 h-10 hover:cursor-pointer" 
                            onClick={() => setActive(true)}
                        >
                             {/* Plus button */}
                            <img src={IconAdd} alt="icon add"/>. 
                        </div>
                    </div>

                    {/* Table+ action*/}
                    <div className="min-h-[200px] " >                        
                            {dataMap[type] ? (
                                <Table data={dataMap[type]} type={type} search={search} handleDelete={handleDelete} handleEdit={handleEdit}/>
                                ) : (
                                <p>unknown type: {type}</p>
                                )}                      
                    
                    </div>
                </div>

                </div>
                {active && type === "Products" && (
                        <AddProductForm active={active} setActive={setActive} setRefresh={setRefresh}/>
                )}
                {active && type === "Category" && (
                        <AddCategoryForm active={active} setActive={setActive} setRefresh={setRefresh}/>
                )}
                {active && type === "Users" && (
                        <AddUsersForm active={active} setActive={setActive} setRefresh={setRefresh}/>
                )}
                {active && type === "Salesmens" && (
                        <AddSellerForm active={active} setActive={setActive} setRefresh={setRefresh}/>
                )}
                {addRec && (
                    <RecommanderForm active={addRec} setActive={setAddRec}/>
                )}                
        </div>
    );
// }
    // console.log("user:",  user)
    // console.log("info: ", information)
  }, []);
  return (
    <div className="flex flex-col min-h-screen ">
      {information.role === "ROLE_ADMIN" && <AdminDashboard />}
      {information.role === "ROLE_SELLER" && <SallerDashboard />}
      {information.role === "ROLE_USER" && <UserDashBoard />}
    </div>
  );
}

