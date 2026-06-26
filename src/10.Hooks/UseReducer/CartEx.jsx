import React, { useReducer } from 'react'

const CartEx = () => {

    const initialState = {
        cart: [],
    };

    const reducer = (state, action) => {
        switch (action.type) {
            case "ADD_ITEM":
                return {
                    ...state,
                    cart: [...state.cart, action.payload],
                };

            case "REMOVE_ITEM":
                return {
                    ...state,
                    cart: state.cart.filter(
                        item => item.id !== action.payload
                    ),
                };

            case "CLEAR_CART":
                return {
                    ...state,
                    cart: [],
                };

            default:
                return state;
        }
    };

    const product = {
        id: 1,
        name: "iPhone 16",
        price: 80000,
    };

    const [state, dispatch] = useReducer(
        reducer,
        initialState
    );


    return (
        <div>
            <h2>Shopping Cart</h2>

            <button
                onClick={() =>
                    dispatch({
                        type: "ADD_ITEM",
                        payload: product,
                    })
                }
            >
                Add Product
            </button>

            <button
                onClick={() =>
                    dispatch({
                        type: "CLEAR_CART",
                    })
                }
            >
                Clear Cart
            </button>

            <h3>Cart Items: {state.cart.length}</h3>

            {state.cart.map((item, index) => (
                <div key={index}>
                    {item.name} - ₹{item.price}

                    <button
                        onClick={() =>
                            dispatch({
                                type: "REMOVE_ITEM",
                                payload: item.id,
                            })
                        }
                    >
                        Remove
                    </button>
                </div>
            ))}
        </div>
    )
}

export default CartEx
