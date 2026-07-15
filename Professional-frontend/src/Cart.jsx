
function Cart({cartItems, clientName}) {
    return (
        <>
            <h1>Cart</h1>
            <p>Hello, {clientName}!</p>
            {cartItems.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                cartItems.map((item) => (
                    <div key={item.id}>
                        <span>{item.name}</span>
                        <span>{item.price}</span>
                    </div>
                ))
            )}
        </>
    )
}

export default Cart;