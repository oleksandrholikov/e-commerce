import { useState, useEffect } from "react";
import IconEdit from "@assets/Icone/icon-edit.png";
import IconDelete from "@assets/Icone/icon-delete.png";
import IconTrier from "@assets/Icone/icon-trier.png";
import Export from "@assets/Icone/icon-export.png";
import { useNavigate } from "react-router-dom";


const Table = ({data, type, search, handleDelete, handleEdit, handelMoreInfo, handleDownload}) => {
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "asc" });
  const [colomns, setColomns] = useState([]);
  const navigate = useNavigate();

  // console.log(data);
  // Utilisateurs\ Vendeurs\ Produits\ Catégories
  useEffect(()=>{
    let cols = [];
    switch (type) {
      case "Produits":
        cols=["id", "titre", "proprietaire", "reduction", "type", "stock", "disponible"];
        break;
      case "Vendeurs":
        cols=["id", "Prenom", "Nom", "Email","Data", "DerniereConn"];
        break;
      case "Utilisateurs":
        cols=["id", "Prenom", "Nom", "Email","Data", "DerniereConn"];
        break;
      case "Catégories":
        cols=["id", "Nom"];
        break;
      case "Favorites":
        cols=["productId", "productName"];
        break;
      case "Emballer":
        cols=["id", "name", "price","start_date", "end_date", "limit_price", "available"];
        break; 
      case "Orders":
        cols=["id", "Client", "DateDeCommande", "Total"];
        break;
      default:
        cols=["id", "name", "owner", "date", "type"];
        break;
    }

    setColomns(cols);
    if (cols.length > 0) {
    setSortConfig({ key: cols[0], direction: "asc" });
    }
  }, [type])
            
  if (!data || data.length === 0) return (
    <p className="text-center hammersmith-one">Aucune donnée disponible</p>
  );

  const filteredData = [...data].filter((item) =>{
    const query = search.toLowerCase();
    return colomns.some((key) =>{
      const value = item[key];
      return typeof value === "string" && value.toLowerCase().includes(query);
    });
  })

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const valA = a[sortConfig.key];
    const valB = b[sortConfig.key];
    if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
    if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });


  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  return (
    <div className="min-h-[200px]">
      <div className="overflow-y-auto max-h-[450px]">
        <table className="min-w-full border border-gray-300 text-[#000]">
          <thead className="sticky top-0 bg-white">
            <tr>
               {colomns.map((item) => (
                  <th
                    key={item}
                    onClick={() => handleSort(item)}
                    className="cursor-pointer px-4 py-2 border"
                  >
                    <div className="flex items-center justify-between gap-1">
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                      <img
                        src={IconTrier}
                        alt="sort icon"
                        className={`w-4 h-4 transition-transform duration-200 ${
                          sortConfig.key === item
                            ? sortConfig.direction === "asc"
                              ? "rotate-0"
                              : "rotate-180"
                            : "opacity-50"
                        }`}
                      />
                    </div>
                  </th>
                ))}           
              <th className="px-4 py-2 border"></th>
              <th className="px-4 py-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((item) => (
              <tr key={item.id} className="bg-gray-50 hover:bg-gray-100 text-lg">
                {colomns.map((col) => (
                  <td key={col} className="px-4 py-2 border">
                    {col === 'available' && (item[col] === true ? 'Oui' : 'Non')}
                    {item[col] ?? "N/A"}
                  </td>
                ))}
                <td
                  className="px-4 py-2 border text-blue-500 cursor-pointer"
                  onClick={
                    (type === "Favorites" || type === "Produits")
                      ? () => navigate(`/product_infos/${item.productId || item.id}`)
                      : () => handelMoreInfo(item.id)
                  }                                
                >
                  Plus d'infos
                </td>
                <td className="px-4 py-2 border">
                  {handleEdit &&  type !== "Favorites"  && (
                    <button className="text-green-500 mr-2" onClick={() => handleEdit(item.id)}>
                      <img src={IconEdit} alt="icon edit"/>
                    </button>
                  )}
                  {(type === "Vendeurs" || type === "Utilisateurs") && (
                    <button className="text-blue-500 max-w-[32px] max-h-[32px]" onClick={() => handleDownload(item.id)}>
                      <img src={Export} alt="icon export"/>
                    </button>
                  )}
                  <button className=" mr-2" onClick={() => handleDelete(item.id)}>
                    <img src={IconDelete} alt="icon delete"/>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
