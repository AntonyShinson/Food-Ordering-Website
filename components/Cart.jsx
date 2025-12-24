import Modal from "./UI/Modal"
import { useContext } from "react"
import CartContext from "../src/store/CartContext"
import Button from "./UI/Button";
import { currencyFormatter } from "../util/fomatting";
import UserProgressContext from "../src/store/UserProgressContext";
import CartItem from "./CartItem";

export default function Cart(){

    const cartCtx=useContext(CartContext);
    const userProgressCtx=useContext(UserProgressContext);
    const cartTotal=cartCtx.items.reduce((totalPrice,item)=>{
        return totalPrice+item.quantity*item.price;
    },0);

    function handleCloseCart(){
        userProgressCtx.hideCart();
    };

    function handleGoToCheckout(){
        userProgressCtx.showCheckout();
    }

    return <Modal className="cart" open={userProgressCtx.progress === 'cart'} 
    onClose={userProgressCtx.progress==='cart' ? handleCloseCart : null}>
        {cartCtx.items.length>0 ?(<h2>Your Cart</h2>):<h2>Your Cart is Empty</h2>}
        <ul>
            {cartCtx.items.map((item) => (<CartItem key={item.id} 
            name={item.name} quantity={item.quantity} price={item.price} 
            onIncrease={()=>cartCtx.addItem(item)} onDecrease={()=>cartCtx.removeItem(item.id)} />))}
        </ul>

        {cartCtx.items.length>0 ? (<p className="cart-total">{currencyFormatter.format(Math.round(cartTotal*50)-1)}</p>):null}
        <p className="modal-actions">
            <Button textOnly onClick={handleCloseCart}>Close</Button>
            {cartCtx.items.length>0 ?(<Button onClick={handleGoToCheckout}>Go To Checkout</Button>):null}        </p>
    </Modal>
}