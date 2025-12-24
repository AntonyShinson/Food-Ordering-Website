import Modal from "./UI/Modal"
import { useContext,useActionState } from "react"
import CartContext from "../src/store/CartContext";
import { currencyFormatter } from "../util/fomatting";
import Input from "./UI/Input";
import Button from './UI/Button';
import UserProgressContext from '../src/store/UserProgressContext';
import useHttp from "./hooks/useHttp";

const requestConfig={
    method:'POST',
    headers:{
        'Content-Type':'application/json'
    }
};


export default function Checkout(){

    function handleClose(){
        UserProgressCtx.hideCheckout();
    };

    function handleFinish(){
        UserProgressCtx.hideCheckout();
        cartCtx.clearCart();
        clearData();
    };

    const cartCtx=useContext(CartContext);
    const UserProgressCtx=useContext(UserProgressContext);

    const {
        data,
        error,
        sendRequest,
        clearData
        }=useHttp('http://localhost:3000/orders',requestConfig);

    const cartTotal=cartCtx.items.reduce((totalPrice,item)=>{
        return totalPrice+item.quantity*item.price;
    },0);

    async function checkoutAction(prevState,fd){
        const customerData=Object.fromEntries(fd.entries());

        await sendRequest(JSON.stringify({order:{
                    items:cartCtx.items,
                    customer:customerData
                }}));

    };

    const[formState,formAction,isSending]=useActionState(checkoutAction,null);

    let actions=(<>
    <Button type="button" textOnly onClick={handleClose}>Close</Button>
    <Button>Submit Order</Button>
    </>);

    if(isSending){
        actions=<span>Sending order data...</span>
    };

    if(data && !error){
        return <Modal open={UserProgressCtx.progress==='checkout'} onClose={handleClose}>
            <h2>Success!!</h2>
            <p>Your order was submitted</p>
            <p className="modal-action">
                <Button onClick={handleFinish}>Okay</Button>
            </p>
        </Modal>
    }

    return <Modal open={UserProgressCtx.progress==='checkout'} onClose={handleClose}>
        <form action={formAction}>
            <h2>Checkout</h2>
            <p>Total Amount:{currencyFormatter.format(Math.round(cartTotal*50)-1)}</p>
            <Input label="Full Name" type="text" id="name"/>
            <Input label="email" id="email" type="email"/>
            <Input label="Address" id="street" type="text"/>
            <div className="control-row">
                <Input label="PIN Address"  type="text" id="postal-code"/>
                <Input label="City" type="text" id="city"/>
            </div>

            {error && <Error title="Failed to submit order" message={error}/>}
            <p className="modal-actions">{actions}</p>
        </form>
    </Modal>
}