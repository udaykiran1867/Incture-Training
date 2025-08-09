import { useSelector, useDispatch } from "react-redux";

function Cart() {
    const cartItems = useSelector(state => state.cart);
    const dispatch = useDispatch();

    const handleRemove = (id) => {
        dispatch({ type: 'REMOVE_FROM_CART', payload: id });
    };
    const totalAmount = cartItems.reduce((total, item) => {
    return total + item.price * item.count;
}, 0);


    return (
        <div>
            <h2>Cart Page:</h2>
            {cartItems.length === 0 ? (
                <p>Cart is empty</p>
            ) : (
                <ul>
                    {cartItems.map((item, index) => (
                        <li key={index}>
                            {item.name} : ₹{item.price} --> Count ({item.count}) = ₹{item.price}
                            <button onClick={() => handleRemove(item.id)}>Remove</button>
                        </li>
                    ))}
                </ul>
            
            )}
           <h2>Total Amount: RS {totalAmount}</h2>
            </div>
       
    );
}

export default Cart;
