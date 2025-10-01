import React, {useState, useEffect, useContext} from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "@hooks/useContext";

//ELEMENTS
import Button from "@elements/Button";
import Table from "@elements/Table";
import TabsMenu from "@elements/Tabs";
import Select from 'react-select';
import AddProductForm from "@elements/AddProductForm";
import EditForm from "@elements/EditForm";
// ICONS && IMAGES
import IconSearch from "@assets/Icone/icon-search.png";
import IconAdd from "@assets/Icone/icon-add.png";
import ProfileImg from "@assets/Images/imgProfileDef.png";
import ProfileImg1 from "@assets/Images/imgProfile1.jpg";
import ProfileImg2 from "@assets/Images/imgProfile2.jpg";
import ProfileImg3 from "@assets/Images/imgProfile3.jpg";
import ProfileImg4 from "@assets/Images/imgProfile4.jpeg";
import ProfileImg5 from "@assets/Images/imgProfile5.jpeg";
import ProfileImg6 from "@assets/Images/imgProfile6.jpg";
import ProfileImg7 from "@assets/Images/imgProfile7.jpeg";
import ProfileImg8 from "@assets/Images/imgProfile8.jpg";
import ProfileImg9 from "@assets/Images/imgProfile9.jpg";
import ProfileImg10 from "@assets/Images/imgProfile10.jpg";
import ProfileImg11 from "@assets/Images/imgProfile11.jpg";
import ProfileImg12 from "@assets/Images/imgProfile12.jpg";
import ProfileImg13 from "@assets/Images/imgProfile13.jpg";
import ProfileImg14 from "@assets/Images/imgProfile14.jpg";
import Close from "@assets/Icone/icon-cross.png"
import SalesmanIcon from "@assets/Icone/icon-salesman.png";

export default function SallerDashboard (){
    const navigate = useNavigate();
    const {user, loading, favorites, removeFavorite, userUpToDate} = useContext(AuthContext);
    const [iconRole, setIconRole] = useState(SalesmanIcon);
    const [products, setProducts]= useState();
    const [orders, setOrders] = useState();    
    const [type, setType] = useState("Produits") 
    const [tabsList, setTabsList] = useState(["Produits", "Orders", "Favorites"]);
    const [search, setSerch] = useState("");
    const [refresh, setRefresh] = useState(false);
    const [data, setData] = useState({});
    const [userAddress, setUserAddress] = useState({});
    const [active, setActive] = useState(false);
    const [edit, setEdit] = useState({
            edit: false,
            id: user.id,
            type: type
        }); 

    const profileImages = {
      imgProfileDef: ProfileImg,
      imgProfile1: ProfileImg1,
      imgProfile2: ProfileImg2,
      imgProfile3: ProfileImg3,
      imgProfile4: ProfileImg4,
      imgProfile5: ProfileImg5,
      imgProfile6: ProfileImg6,
      imgProfile7: ProfileImg7,
      imgProfile8: ProfileImg8,
      imgProfile9: ProfileImg9,
      imgProfile10: ProfileImg10,
      imgProfile11: ProfileImg11,
      imgProfile12: ProfileImg12,
      imgProfile13: ProfileImg13,
      imgProfile14: ProfileImg14,
    };


    const dataMap ={
        Orders: orders,
        Favorites: favorites,
        Produits: products    
    }

    const [image, setImage] = useState([
      { value: "imgProfileDef", label: "Default" },
      { value: "imgProfile1", label: "Sherlock Holmes" },
      { value: "imgProfile2", label: "One Piece - Luffy" },
      { value: "imgProfile3", label: "Fairy Tail" },
      { value: "imgProfile4", label: "Asta" },
      { value: "imgProfile5", label: "Bleach - Ichigo" },
      { value: "imgProfile6", label: "Bleach - Urahara" },
      { value: "imgProfile7", label: "Naruto" },
      { value: "imgProfile8", label: "Naruto - Urahara" },
      { value: "imgProfile9", label: "Nana & Hachi" },
      { value: "imgProfile10", label: "Strawberry glass" },
      { value: "imgProfile11", label: "Strawberry glass pink" },
      { value: "imgProfile12", label: "Sawako" },
      { value: "imgProfile13", label: "Sawako anime" },
      { value: "imgProfile14", label: "Jujutsu Kaisen" },
    ]);
    let editContent = null;
    useEffect(()=>{
            if(type === "Produits"){
                try{
                    fetch("http://127.0.0.1:8000/products?populate=type,user&&user.id="+user.id,{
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
                            titre: item.name,
                            prix: item.price,
                            notes: item.rating,
                            vues: item.views,
                            proprietaire: item.user?.username ?? "inconnue",
                            type: item.type?.name ?? "inconnue",
                            date: item.create_at?.slice(0, 10) ?? "N/A",
                            stock: item.stock,
                            disponible: item.available ? "Oui": "Non",
                            reduction: item.reduction ? item.reduction + "%" : "Non"                         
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
          try {
            fetch("http://127.0.0.1:8000/orders?user.id="+user.id, {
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
                  id: item.id,
                  Client: item.email,
                  DateDeCommande: item.orderDate?.slice(0, 10) ?? "N/A",
                  Total: item.totalPrice + "€",
                }));
                // console.log("normalized:", normalized);
                setOrders(normalized);            
              });
          } catch (err) {
            console.log(err);
          }
    }, [])
    const clickButton = function(){
        setEdit({
            edit: true,
            id: user.id,
            type: 'users'
        })
    }

    const handleDelete = (id) =>{
        if(type === "Favorites"){
                removeFavorite(id);
                setRefresh(prev => !prev);
        }else{
                let key = "";
                if(type === "Produits"){
                    key = "products"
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
    
    }

    const handleUpToDate = () => {
                let updatedData = {};
    
                
                if (data.image) {
                    updatedData.image = data.image;
                }
    
                if (data.birthday) {
                    updatedData.birthday = new Date(data.birthday).toISOString();
                }
    
                if (userAddress && Object.keys(userAddress).length > 0) {
                    updatedData.userAddress = userAddress;
                }
    
                userUpToDate(updatedData); 
                setData({
                    ...data,
                    ...updatedData
                });
    
                setEdit({
                    edit: false,
                    id: user.id,
                    type: 'users'
                });
    
                // console.log("toUpDate:", updatedData);
                // console.log('edit');
    };
    const handleEdit = (id) =>{
        // console.log("Click edit:", id)
            setEdit({
                edit: true,
                id: id,
                type: type.toLowerCase(), 
            });
               
    }


    if(edit.edit && edit.type === 'users'){
           editContent = (
             <div className="fixed inset-0 bg-gray-900 bg-opacity-50 z-10 flex items-center justify-center">
               <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-lg p-8 w-full max-w-4xl z-10">
                 <div className="flex justify-between items-center mb-6">
                   <h2 className="text-2xl font-bold text-black">
                     Modifier mes informations
                   </h2>
                   <div
                     className="flex size-7 hover:cursor-pointer hover:bg-slate-100 hover:rounded-full"
                     onClick={() =>
                       setEdit({
                         edit: false,
                         id: null,
                         type: null,
                       })
                     }
                   >
                     <img src={Close} alt="close this form" />
                   </div>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <label>
                     Prénom :
                     <input
                       type="text"
                       value={data.firstname}
                       onChange={(e) =>
                         setData({ ...data, firstname: e.target.value })
                       }
                       className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                     />
                   </label>
                   <label>
                     Nom :
                     <input
                       type="text"
                       value={data.lastname}
                       onChange={(e) =>
                         setData({ ...data, lastname: e.target.value })
                       }
                       className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                     />
                   </label>
                   <label>
                     Username :
                     <input
                       type="text"
                       value={data.username}
                       onChange={(e) =>
                         setData({ ...data, username: e.target.value })
                       }
                       className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                     />
                   </label>
                   <label>
                     Email :
                     <input
                       type="text"
                       value={data.email}
                       onChange={(e) =>
                         setData({ ...data, password: e.target.value })
                       }
                       className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                     />
                   </label>
                   <label>
                     Mot de passe :
                     <input
                       type="password"
                       placeholder="********"
                       onChange={(e) =>
                         setData({ ...data, password: e.target.value })
                       }
                       className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                     />
                   </label>
                   <label>
                     Date de naissance :
                     <input
                       type="date"
                       onChange={(e) => {
                         setData((prev) => ({
                           ...prev,
                           birthday: e.target.value,
                         }));
                       }}
                       className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                     />
                   </label>
                   <label>
                     Image :
                     <Select
                       name="image"
                       label="Image"
                       isMulti={false}
                       options={image}
                       onChange={(selectedOption) => {
                         const value = selectedOption?.value;
                         setData((prev) => ({ ...prev, image: value }));
                       }}
                     />
                   </label>
                   <label>
                     Adresse :
                     <input
                       type="text"
                       onChange={(e) => {
                         setUserAddress((prev) => ({
                           ...prev,
                           address: e.target.value,
                         }));
                       }}
                       className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                       placeholder="999 rue Doctor Stone"
                     />
                   </label>
                   <label>
                     Ville :
                     <input
                       type="text"
                       onChange={(e) => {
                         setUserAddress((prev) => ({
                           ...prev,
                           city: e.target.value,
                         }));
                       }}
                       className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                       placeholder="Paris"
                     />
                   </label>
                   <label>
                     Pays:
                     <input
                       type="text"
                       onChange={(e) => {
                         setUserAddress((prev) => ({
                           ...prev,
                           country: e.target.value,
                         }));
                       }}
                       className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                       placeholder="France"
                     />
                   </label>
                   <label>
                     Code postal:
                     <input
                       type="text"
                       onChange={(e) => {
                         setUserAddress((prev) => ({
                           ...prev,
                           zipcode: e.target.value,
                         }));
                       }}
                       className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                       minLength="5"
                       maxLength="5"
                       placeholder="94000"
                     />
                   </label>
                 </div>
                 <Button btnTitle="Enregistrer" btnHandler={handleUpToDate} />
               </div>
             </div>
           );
    }
    if(edit.edit && edit.type === 'products'){
        editContent = (
            <EditForm data={edit} setEdit={setEdit} setRefresh={setRefresh}/>
        ) 
    }
    // useEffect(()=>{
    //     console.log("edit: ", edit)
    // },[edit])


    return (
      <div className="flex-1 flex p-12 gap-3">
        {/* Profile info */}
        <div className="flex flex-col gap-6 max-w-96 ">
          {/* Image */}
          <div className="w-[402px] h-[292px] flex items-center justify-center rounded-3xl">
            <img
              src={profileImages[user.image] || ProfileImg}
              alt="My profile image"
              className="w-full h-full object-contain rounded-3xl"
            />
          </div>

          {/* Info-Block */}
          <div className="flex-1 flex-col gap-2 bg-white rounded-md ">
            <div className="flex flex-col text-[#000] items-center justify-between gap-2 p-4">
              <div className="flex flex-col items-center gap-2 justify-self-start ">
                <div className="flex items-center gap-2 justify-self-start ">
                  <div className=" w-[40px] h-[40px]">
                    <img src={iconRole} alt="icon Role" />
                  </div>
                  <h2 className="justify-self-start text-2xl font-bold text-center">
                    Information personnelle
                  </h2>
                </div>
                <ul className="flex flex-col gap-2 justify-self-end w-full overflow-auto">
                  <li className="flex gap-2 justify-start items-center bg-[#b3b5ff] rounded-xl text-white p-2 w-full">
                    <span className="font-semibold text-base md:text-lg w-36">
                      Username :
                    </span>
                    <span className="text-base md:text-lg">
                      {user.username}
                    </span>
                  </li>

                  <li className="flex gap-2 justify-start items-center bg-[#b3b5ff] rounded-xl text-white p-2 w-full">
                    <span className="font-semibold text-base md:text-lg w-36">
                      👤 Nom :
                    </span>
                    <span className="text-base md:text-lg">
                      {user.firstname} {user.lastname}
                    </span>
                  </li>

                  <li className="flex gap-2 justify-start items-center bg-[#b3b5ff] rounded-xl text-white p-2 w-full">
                    <span className="font-semibold text-base md:text-lg w-36">
                      📅 D.D.N :
                    </span>
                    <span className="text-base md:text-lg">
                      {user.birthday
                        ? new Date(user.birthday).toLocaleDateString("fr-FR")
                        : "—"}
                    </span>
                  </li>

                  <li className="flex gap-2 justify-start items-center bg-[#b3b5ff] rounded-xl text-white p-2 w-full">
                    <span className="font-semibold text-base md:text-lg w-36">
                      📧 Email :
                    </span>
                    <span className="text-base md:text-lg">{user.email}</span>
                  </li>

                  {user.userAddress && (
                    <li className="flex gap-2 justify-start bg-[#b3b5ff] rounded-xl text-white p-2 w-full">
                      <span className="font-semibold text-base md:text-lg w-36">
                        📍 Adresse :
                      </span>
                      <div className="flex flex-col text-sm md:text-base leading-relaxed">
                        {user.userAddress.address && (
                          <span>{user.userAddress.address}</span>
                        )}
                        {(user.userAddress.zipcode ||
                          user.userAddress.city) && (
                          <span>
                            {user.userAddress.zipcode} {user.userAddress.city}
                          </span>
                        )}
                        {user.userAddress.country && (
                          <span>{user.userAddress.country}</span>
                        )}
                      </div>
                    </li>
                  )}
                </ul>
              </div>
              <Button
                btnTitle="Modifier les informations"
                btnHandler={clickButton}
              />
            </div>
          </div>
        </div>
        {/* Main-blok+statistika */}
        <div className="flex flex-col bg-white p-4 gap-4 w-full rounded-md">
          {/* Tabs */}
          <TabsMenu tabsList={tabsList} onTabChange={setType} />
          <div className="flex items-center gap-2">
            <div className="flex-1 h-12 relative">
              {/* SearchBar */}
              <input
                className="w-full bg-gray-100 pl-4 rounded-3xl focus:border-[#00DB91] focus:outline-none p-2 text-[#000] border-[2px]"
                placeholder="Recherche"
                onChange={(e) => setSerch(e.target.value)}
              />
              <img
                className="absolute right-2 top-1 hover:cursor-pointer hover:right-2.5"
                src={IconSearch}
                alt="search icon"
              />
            </div>
            {type === "Produits" && (
              <div
                className="w-10 h-10 hover:cursor-pointer"
                onClick={() => setActive(true)}
              >
                {/* Plus button */}
                <img src={IconAdd} alt="icon add" />.
              </div>
            )}
          </div>
          {dataMap[type] ? (
          <Table
            data={dataMap[type]}
            type={type}
            search={search}
            handleDelete={handleDelete}
            handleEdit={type !== "Orders" ? handleEdit : undefined}
          />
          ) : (
            <p>type inconnu: {type}</p>
          )}
        </div>
        {editContent}
        {active && type === "Produits" && (
          <AddProductForm
            active={active}
            setActive={setActive}
            setRefresh={setRefresh}
            handleEdit={handleEdit}
          />
        )}
      </div>
    );
    
}