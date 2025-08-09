import { useDispatch } from "react-redux"
import { addToCart } from "../new_redux/action";
const Products=[
    {id:100,name:'Iphone',price:15000},
    {id:200,name:'Laptop',price:90000},
    {id:300,name:'microoven',price:5000},
    {id:400,name:'mouse',price:800},

]

function ProductList(){
        const dispatch=useDispatch();

        return (
            <div>
                <h2>Product:</h2>
                {Products.map(product=>(
                    <div key={product.id} style={{marginBottom:'10px'}}>
                        <span>{product.name}::{product.price}</span>
                        <button style={{marginLeft:'10px'}}onClick={()=>dispatch(addToCart(product))}>ADD TO CART</button>
                        </div>
                ))}
            </div>
        )

}
export default ProductList