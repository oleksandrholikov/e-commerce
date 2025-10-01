import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "@hooks/useContext";
import { EmballerContext } from '@hooks/EmballerContext';
//ELEMENTS
import Button from "@elements/Button";
import Table from "@elements/Table";
import TabsMenu from "@elements/Tabs";
import AddProductForm from "@elements/AddProductForm";
import AddCategoryForm from "@elements/AddCategoryForm";
import AddUsersForm from "@elements/AddUsersForm";
import AddSellerForm from "@elements/AddSellerForm";
import AddEmballerForm from "@elements/AddEmballerForm";
import EditForm from "@elements/EditForm";
import RecommanderForm from "@elements/RecommanderForm";
import DestinationsForm from "@elements/DestinationsForm";
import ShowMoreInfo from "@elements/ShowMoreInfo";
//ICONS && IMAGES
import IconAdd from "@assets/Icone/icon-add.png";
import IconSearch from "@assets/Icone/icon-search.png";

export default function AdminDashboard() {
  const { user, loading, userLogOut } = useContext(AuthContext);
  const {emballer, deleteEmballer} = useContext(EmballerContext);
  const [information, setInformation] = useState({});
  const navigate = useNavigate();
  const [products, setProducts] = useState();
  const [orders, setOrders] = useState();  
  const [type, setType] = useState("Produits");
  const [users, setUsers] = useState();
  const [moreInfo, setMoreInfo] = useState({
    id: null,
    showMore: false,
  })
  const [salesmens, setSalesmens] = useState();
  const [category, setCategory] = useState();
  const [tabsList, setTabsList] = useState([
    "Produits",
    "Utilisateurs",
    "Vendeurs",
    "Catégories",
    "Emballer",
    "Orders",
    "Statistics",
  ]);
  const [search, setSerch] = useState("");
  const [refresh, setRefresh] = useState(false);
  const [active, setActive] = useState(false);
  const [addRec, setAddRec] = useState(false);
  const [modal, setModal] = useState(false);
  const [edit, setEdit] = useState({
    edit: false,
    id: null,
    type: null,
  });
  const dataMap = {
    Produits: products,
    Utilisateurs: users,
    Vendeurs: salesmens,
    Catégories: category,
    Emballer: emballer,
    Orders: orders,
    Statistics: null,
  };
  useEffect(() => {
    if (loading) {
      return;
    }
    setInformation({
      username: user.username,
      email: user.email,
      role: user.roles[0],
    });
    // console.log("user:", user);
    // console.log("info: ", information);
  }, []);
  useEffect(() => {
    if (type === "Produits") {
      try {
        fetch("http://127.0.0.1:8000/products?populate=type,user", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        })
          .then((res) => {
            return res.json();
          })
          .then((data) => {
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
              disponible: item.available ? "Oui" : "Non",
              reduction: item.reduction ? item.reduction + "%" : "Non",
            }));
            setProducts(normalized);
          })
          .catch((err) => {
            console.log(err);
          });
      } catch (err) {
        console.log(err);
      }
    }
  }, [type, refresh]);
  useEffect(() => {
    if (type === "Utilisateurs") {
      try {
        fetch("http://127.0.0.1:8000/users?roles=ROLE_USER", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        })
          .then((res) => {
            return res.json();
          })
          .then((data) => {
            // console.log("useEffect:", data.member);
            const normalized = data.member.map((item) => ({
              id: item.id,
              Prenom: item.firstname,
              Nom: item.lastname,
              Email: item.email,
              Data: item.date_of_creation?.slice(0, 10) ?? "N/A",
              DerniereConn: item.date_of_last_log?.slice(0, 10) ?? "N/A",
            }));
            setUsers(normalized);
          })
          .catch((err) => {
            console.log(err);
          });
      } catch (err) {
        console.log(err);
      }
    }
  }, [type, refresh]);
  useEffect(() => {
    if (type === "Vendeurs") {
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
              id: item.id,
              Prenom: item.firstname,
              Nom: item.lastname,
              Email: item.email,
              Data: item.date_of_creation?.slice(0, 10) ?? "N/A",
              DerniereConn: item.date_of_last_log?.slice(0, 10) ?? "N/A",
            }));
            setSalesmens(normalized);
          })
          .catch((err) => {
            console.log(err);
          });
      } catch (err) {
        console.log(err);
      }
    }
  }, [type, refresh]);
  useEffect(() => {
    if (type === "Catégories") {
      try {
        fetch("http://127.0.0.1:8000/categories", {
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
              Nom: item.name,
            }));
            setCategory(normalized);
          });
      } catch (err) {
        console.log(err);
      }
    }
  }, [type, refresh]);
  useEffect(()=>{
    if (type === "Orders") {
      try {
        fetch("http://127.0.0.1:8000/orders", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        })
          .then((res) => {
            return res.json();
          })
          .then((data) => {
            console.log(data.member)
            const normalized = data.member.map((item) => ({
              id: item.id,
              Client: item.email,
              DateDeCommande: item.orderDate?.slice(0, 10) ?? "N/A",
              Total: item.totalPrice + "€",
            }));
            setOrders(normalized);            
          });
      } catch (err) {
        console.log(err);
      }
    } 
  },[type, refresh])
  const handleDelete = (id) => {
    let key = "";
    if (type === "Produits") {
      key = "products";
    }
    if (type === "Utilisateurs" || type === "Vendeurs") {
      key = "users";
    }
    if (type === "Catégories") {
      key = "categories";
    }
    if(type === "Orders"){
      key = "orders";
    }
    if(type === "Emballer"){
      deleteEmballer(id);
      setRefresh((prev) => !prev);
      return
    }
    // console.log(key)
    if (!confirm("Êtes-vous sûr de vouloir supprimer cet élément ?")) {
      return;
    }
    try {
      fetch(`http://127.0.0.1:8000/${key}/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      }).then((res) => {
        if (res.ok) {
          alert(
            `Element with id ${id} has been deleted successfully from ${type}`
          );
          setRefresh((prev) => !prev);
        }
      });
    } catch (err) {}
  };

  const handleEdit = (id) => {
    // console.log("editID:", id, "type:", type)
    let key = "";
    if (type === "Produits") {
      key = "products";
    }
    if (type === "Utilisateurs" || type === "Vendeurs") {
      key = "users";
    }
    if (type === "Catégories") {
      key = "categories";
    }
    if (type === "Emballer"){
      key = "emballer"
    }
    setEdit({
      edit: true,
      id: id,
      type: key,
    });
  };
  const handleRecommander = () => {
    setAddRec(true);
  };
  const handleWhitelist = () => {
    // const country = e.target.value
    setModal("destinationsForms");
  };
  const handelMoreInfo = (id) =>{
    setMoreInfo({id: id, showMore: !moreInfo.showMore})
  }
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
  useEffect(() => {
    // console.log("Sall:", salesmens);
  }, [salesmens]);
  if (edit.edit) {
    return <EditForm data={edit} setEdit={setEdit} setRefresh={setRefresh} />;
  }
  return (
    <div className="flex-1 flex-col p-12 gap-3">
      <div className="flex gap-3 w-full my-[0.5rem]">
        <Button
          btnTitle="Ajouter aux recommandations"
          btnHandler={handleRecommander}
        />
        <Button
          btnTitle="Gérer les destinations"
          btnHandler={handleWhitelist}
        />       
      </div>

      {/* Main-blok+statistika */}
      <div className="flex flex-col bg-white p-4 gap-4 w-full">
        {/* Main-blok+statistika */}
        <div className="flex flex-col bg-white p-4 gap-4 w-full">
          {/* Tabs */}
          <TabsMenu tabsList={tabsList} onTabChange={setType} />
          {/* Search+ add */}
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
            <div
              className="w-10 h-10 hover:cursor-pointer"
              onClick={() => setActive(true)}
            >
              {/* Plus button */}
              <img src={IconAdd} alt="icon add" />.
            </div>
          </div>
          {/* Table+ action*/}
          <div className="min-h-[200px] ">
            {dataMap[type] ? (
              <Table
                data={dataMap[type]}
                type={type}
                search={search}
                handleDelete={handleDelete}
                handleEdit={handleEdit}
                handelMoreInfo={handelMoreInfo}
                handleDownload ={downloadUserExcel}
              />
            ) : (
              <p>type inconnu: {type}</p>
            )}
          </div>
        </div>
        {active && type === "Produits" && (
          <AddProductForm
            active={active}
            setActive={setActive}
            setRefresh={setRefresh}
          />
        )}
        {active && type === "Catégories" && (
          <AddCategoryForm
            active={active}
            setActive={setActive}
            setRefresh={setRefresh}
          />
        )}
        {active && type === "Utilisateurs" && (
          <AddUsersForm
            active={active}
            setActive={setActive}
            setRefresh={setRefresh}
          />
        )}
        {active && type === "Vendeurs" && (
          <AddSellerForm
            active={active}
            setActive={setActive}
            setRefresh={setRefresh}
          />
        )}
        {active && type === "Emballer" && (
          <AddEmballerForm
            active={active}
            setActive={setActive}
            setRefresh={setRefresh}
          />
        )}
        {addRec && <RecommanderForm active={addRec} setActive={setAddRec} />}        
        {modal == "destinationsForms" && <DestinationsForm close={setModal} />}
        <ShowMoreInfo moreInfo={moreInfo} setMoreInfo={setMoreInfo} />
      </div>
    </div>
  );
}
