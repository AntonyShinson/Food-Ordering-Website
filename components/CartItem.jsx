import {currencyFormatter} from '../util/fomatting';

export default function CartItem({name,quantity,price,onIncrease,onDecrease}){

    const totalPrice=price*quantity;
    const roundOffPrice=currencyFormatter.format(Math.round(totalPrice*50)-1);

    return <li className="cart-item">
        <p>
            {name}-{quantity}-{roundOffPrice}
        </p>
        <p className="cart-item-actions">
        <button onClick={onDecrease}>-</button>
        <span>{quantity}</span>
        <button onClick={onIncrease}>+</button>
        </p>
    </li>
}