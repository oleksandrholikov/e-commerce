import React, {use, useEffect, useState, useContext} from "react";
import Select from 'react-select';
import Button from "@elements/Button";
import Close from "@assets/Icone/icon-cross.png"
import { EmballerContext } from '@hooks/EmballerContext';


export default function EditForm ({data, setEdit, setRefresh}){    
    const [info, setInfo] = useState({});    
    const {emballer, updateEmballer} = useContext(EmballerContext);
    const [toUpToDate, setToUpToDate] = useState({})
    const [category, setCategory] = useState([])
    const [language, setLanguage] = useState([])
    const [type, setType] = useState([]);    
    const [available, setAvailable] = useState([
        {value: true, label: "Oui"},
        {value: false, label: "Non"}
    ])
    const [status, setStatus] = useState([
        {value: true, label: "Neuf"},
        {value: false, label: "D'occasion"}
    ])
    const [selectValues, setSelectValues] = useState({});
    

    const inputs = {
        users: [
            { name: 'firstname', label: 'First Name', type: 'text' },
            { name: 'lastname', label: 'Last Name', type: 'text' },
            { name: 'username', label: 'Username', type: 'text' }, 
            { name: 'email', label: 'Email', type: 'email' },
            // { name: 'birthday', label: 'Birthday', type: 'date'},
            // { name: 'membership', label: 'Membership', type: 'select', options: ["free", "premium"]},
            { name: 'roles', label: 'Roles', type: 'select', options: ["ROLE_SELLER", "ROLE_USER"]},
            { name: 'image', label: 'Image url', type: 'text'},
            { name: 'userAddress.address', label: 'Address', type: 'text' },
            { name: 'userAddress.city', label: 'City', type: 'text' },
            { name: 'userAddress.country', label: 'Country', type: 'text' },
            { name: 'userAddress.zipcode', label: 'Zip Code', type: 'text' }
        ],
        products: [
            { name: 'name', label: 'Name', type: 'text' },            
            { name: 'bio', label: 'Description', type: 'text' },
            { name: 'type', label: 'Type', type: 'select' , isMulti: false, options: type},
            { name: 'price', label: 'Price', type: 'number' },            
            { name: 'image', label: 'Image', type: 'file' },            
            { name: 'author', label: 'Author', type: 'text' },
            { name: 'pages', label: 'Pages', type: 'number' },
            { name: 'language', label: 'Language', type: 'select', isMulti: false, options: language},
            { name: 'categories', label: 'Category', type: 'select', isMulti: true, options: category},
            { name: 'ISBN', label: 'ISBN', type: 'text' },
            { name: 'published', label: 'Published', type: 'date' },
            { name: 'size', label: 'Size', type: 'text' },
            { name: 'status', label: 'Status', type: 'select',isMulti: false, options: status },
            {name: 'stock', label: 'Stock', type: 'number'},
            {name: 'reduction', label: 'Reduction', type: 'number'},
            {name: 'available', label: 'Available', type: 'select', options: available}
        ],
        categories: [
            { name: 'name', label: 'Name', type: 'text' },            
        ],
        emballer :[
                { name: 'name', label: 'Name', type: 'text' },
                { name: 'price', label: 'Price', type: 'number' },
                { name: 'start_date', label: 'Date de début', type: 'date' },
                { name: 'end_date', label: 'Date de fin', type: 'date' },  
                { name: 'limit_price', label: 'Limit_price', type: 'number' },  
                {name: 'available', label: 'Available', type: 'select', options: available}
        ]
    }
    useEffect(() => {
        if(data.type === "emballer") {
            let res = emballer.find((item)=>item.id == data.id)
            setInfo(res);            
        }else{
            fetch(`http://127.0.0.1:8000/${data.type}/${data.id}`,{
                method:"GET",
                headers:{
                    "Content-Type":"application/json",
                }
            })
            .then((res)=>{
                return res.json();
            })
            .then((data)=>{
                setInfo(data);
            })
                }
    }, []);

    // useEffect(()=>{
    //     console.log("data:", data)
    // }, [data])
    // Get all lists for select inputs
    //
    useEffect(()=>{
        if(data.type === 'products'){
            fetch(`http://127.0.0.1:8000/categories`,{
            method:"GET",
            headers:{
                "Content-Type":"application/json",
            }
        })
        .then((res)=>{
            return res.json();
        })
        .then((data)=>{            
            if(data && data.member && Array.isArray(data.member)){
                const simplified = data.member.map(item=>({
                    value : item["@id"],
                    label: item["name"]
                }));
                setCategory(simplified);

            }
        })
        .catch((err)=>{
            console.log(err);
        })
        
        } 
    },[info])
    // LANGUAGE
    useEffect(()=>{
        if(data.type === 'products'){
            fetch(`http://127.0.0.1:8000/languages`,{
                method:"GET",
                headers:{
                    "Content-Type":"application/json",
                }
            })
            .then((res)=>{
                return res.json();
            })
            .then((data)=>{
                if(data && data.member && Array.isArray(data.member)){
                    const simplified = data.member.map(item=>({
                    value : item["@id"],
                    label: item["name"]
                }));
                setLanguage(simplified);
                }
            })
            .catch((err)=>{
                console.log(err);
            })
        }
    },[info])
    // TYPE
    useEffect(()=>{
        if(data.type === 'products'){
            fetch(`http://127.0.0.1:8000/types`,{
            method:"GET",
            headers:{
                "Content-Type":"application/json",
            }
        })
        .then((res)=>{
            return res.json();
        })
        .then((data)=>{
            if(data && data.member && Array.isArray(data.member)){
                const simplified = data.member.map(item=>({
                    value : item["@id"],
                    label: item["name"]
                }));
                setType(simplified);
            }            
        })
        .catch((err)=>{
            console.log(err);
        })
        
        } 
    },[info])   
    
    useEffect(() => {
        if (info && category.length > 0) {
            const selectedCategories = category.filter(opt =>
                info.categories?.includes(opt.value)
            );

            setSelectValues(prev => ({
                ...prev,
                categories: selectedCategories
            }));
        }
    }, [info, category]);

    const normalizeDate = (dateString) => {
        if (!dateString) return '';
        return dateString.split('T')[0]; // "1997-02-25"
    };
    
    function parseByType(value, type, isMulti = false) {
        if (type === 'number') {
            return parseInt(value, 10);
        }
        if (type === 'select') {
            if (isMulti) {
                return Array.isArray(value) ? value.map(v => v.value ?? v) : [];
            } else {
                return value?.value ?? value;
            }
        }
        return value;
    }

    const normalizeInfo = (info) => {
        const normalized = {};
        const userAddress = {};

       for (const [key, value] of Object.entries(info)) {
            if (key.startsWith("userAddress.")) {
            const addressKey = key.split(".")[1];
            userAddress[addressKey] = value;
            } else if (key === "roles") {
            normalized[key] = Array.isArray(value)
                ? value
                : typeof value === "string"
                ? [value]
                : [];
            } else {
            normalized[key] = value;
            }
        }

        normalized.userAddress = {            
            ...userAddress,
        };        
        return {            
            ...normalized            
        };
        };
    const normalizeProductInfo = (info) =>{
        const inProductInfo = ['bio', 'author', 'pages', 'language', 'status', 'ISBN', 'published', 'size'];
        const normalized = {};
        const productInfo ={};
        
        const inputConfig = inputs.products; 

        for (const [key, value] of Object.entries(info)) {
            const fieldConfig = inputConfig.find(field => field.name === key);

            
            if (!fieldConfig) continue;

            const { type, isMulti } = fieldConfig;

            
            if (inProductInfo.includes(key)) {
                productInfo[key] = parseByType(value, type, isMulti);
            }
            else if (key === 'category') {
                
                normalized[key] = Array.isArray(value) ? value : [value];
            }
            else {
                normalized[key] = parseByType(value, type, isMulti);
            }
        }

        normalized.productInfo = { ...productInfo };

        return normalized;
    }
    const handlerEdit= async()=>{
        let normalized = {};
        if(!confirm("Êtes-vous sûr de vouloir modifier ces données ?")){
            return;
        }
        if(data.type ==='categories'){
            normalized = {
                name: toUpToDate.name,
            }
        }
        if(data.type == 'users'){            
            normalized = normalizeInfo(toUpToDate);           
        }
        if(data.type == 'products'){            
            normalized = normalizeProductInfo(toUpToDate);
            // console.log("norm:", normalized);            
        }
        if(data.type == 'emballer'){
            // console.log("id:", info.id.id ?? info.id,"data.id",data.id, "toUpToDate:", toUpToDate)
            updateEmballer(info.id.id ?? info.id,  toUpToDate)
            setRefresh(true);
            setEdit({
                edit: false,
                id: null,
                type: null,
            })
            // console.log("test:", toUpToDate);
            return
        }
        await fetch(`http://127.0.0.1:8000/${data.type}/${data.id}`,{
            method:"PATCH",
            headers:{
                "Content-Type": "application/merge-patch+json",
                "Accept": "application/ld+json"
            },
            body: JSON.stringify(normalized)
        })
        .then((res)=>{
            return res.json();
        })
        .then((data)=>{
            // console.log("res:",data);
            setRefresh(true);
            setEdit({
                edit: false,
                id: null,
                type: null,
            })
        })
        .catch((err)=>{
            console.log(err);
        })                    
    }


    // console.log("IN info:", info)  

    
    return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-lg p-8 w-full max-w-4xl z-10">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-black">Modifier les informations</h2>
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
            {inputs[data.type].map(({ name, label, type, options, isMulti }, index) => (
                
            <div key={index} className="flex flex-col">
                <label htmlFor={name} className="mb-1 font-semibold text-sm text-gray-700">
                {label}
                </label>

                {type === 'select' ? (                    
                    <Select
                        name={label}
                        isMulti={isMulti}
                        options={options}
                        value={selectValues[name] || null}
                        onChange={(selectedOption) => {
                            const value = isMulti
                                ? selectedOption?.map(opt => opt.value)
                                : selectedOption?.value;

                            setSelectValues(prev => ({
                                ...prev,
                                [name]: selectedOption
                            }));

                            setToUpToDate({ ...toUpToDate, [name]: value });
                        }}
                    />
                ) : (
                <input
                    type={type}
                    id={name}
                    name={name}
                    placeholder={name === 'birthday' ? normalizeDate(info[name]) : info[name] || ''}                     
                    onChange={(e) => setToUpToDate({ ...toUpToDate, [name]: type==='number'? parseFloat(e.target.value) : e.target.value })}
                    className="p-2 border-2 rounded-2xl text-black focus:outline-none focus:ring focus:ring-blue-500 bg-white"
                    required
                />
                )}
            </div>
            ))}
        </div>

        <div className="mt-8 flex justify-end">
            <Button btnTitle="Edit" btnHandler={handlerEdit} />
        </div>
        </div>
    </div>
    );

}