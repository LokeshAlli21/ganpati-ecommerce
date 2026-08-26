import {
    createContext,
    useState,
    useContext,
} from 'react'

const AppContext = createContext(null)

export const AppProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addToCart = (product) => {
        setCart((currentCart) => {
        const existingProduct = currentCart.find(
            (item) => item.id === product.id
        );

        if (existingProduct) {
            return currentCart.map((item) =>
            item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
        }

        return [
            ...currentCart,
            {
            ...product,
            quantity: 1,
            },
        ];
        });
    };

    const removeFromCart = (productId) => {
        setCart((currentCart) =>
        currentCart.filter((item) => item.id !== productId)
        );
    };

    const clearCart = () => {
        setCart([]);
    };

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <AppContext.Provider
        value={{
            cart,
            cartCount,
            addToCart,
            removeFromCart,
            clearCart,
        }}
        >
        {children}
        </AppContext.Provider>
    );

}

export const useApp = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useApp must be used inside AppProvider");
  }

  return context;
};