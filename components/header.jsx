import logo from '../public/logo.jpg';
import Button from './UI/Button';
import CartContext from '../src/store/CartContext';
import { useContext } from 'react';
import userProgressContext from '../src/store/UserProgressContext';

export default function Header(){

    const cartCtx= useContext(CartContext);
    const userProgressCtx=useContext(userProgressContext);
    const cartLength = cartCtx.items.reduce((totalNumberOfItems,item)=>{
        return totalNumberOfItems+item.quantity;
    },0);

    function handleShowCart(){
        userProgressCtx.showCart();
    };
    return <header id="main-header">
        <div id="title">
            <img src={logo}/>
            <h1>React Food</h1>
        </div>
        <nav>
            <Button textOnly onClick={handleShowCart}>Cart ({cartLength})</Button>
        </nav>
    </header>
}