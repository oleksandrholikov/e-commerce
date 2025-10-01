// import './style/home.css';
import { useNavigate } from "react-router-dom";
export default Product;

function Product({id, go, image, name, price, rating}) {
    const navigate = useNavigate();
    // console.log("id = " + id);
    const addToCart = (id_product) => {
        if (sessionStorage.getItem(id_product) === null) {
            sessionStorage.setItem(id_product, 0);
        }
        sessionStorage.setItem(id_product, parseInt(sessionStorage.getItem(id_product)) + 1);
        console.log("Add to cart: " + id_product);
    }
    
    return (
        <div className='bg-[#979ED8] border border-black my-0 py-[10px] px-[20px] rounded-md'>
            <span className='cursor-pointer' onClick={() => navigate(`${go}`)}>
                <img src={image.src} alt={image.alt} className='w-[100px]'/>
                <p>{name}</p>
                <p>{price}€</p>
                <p>{rating}/5</p>
            </span>
            <button className='m-[10px] px-[5px] bg-[#FF8614] text-white rounded-md hover:bg-[#646AD8] transition-all duration-500 ease-in-out' onClick={() => addToCart(id)}>Add to cart</button>
        </div>
    );
}