import { FaTrash } from "react-icons/fa";
import { CartItem as CartItemType, useCart } from "../context/CartContext";

interface Props {
  item: CartItemType;
}

function CartItem({ item }: Props) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.cartId, item.quantity - 1);
    }
  };

  const handleIncrease = () => {
    updateQuantity(item.cartId, item.quantity + 1);
  };

  const handleRemove = () => {
    removeFromCart(item.cartId);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">

      {/* LEFT SECTION */}
      <div className="flex gap-4 sm:gap-5">
        <img
          src={item.image}
          alt={item.title}
          className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-100 rounded-xl object-cover"
        />
        <div>
          <h3 className="font-semibold text-sm sm:text-base">{item.title}</h3>
          <p className="text-xs sm:text-sm text-gray-500">Size: {item.selectedSize}</p>
          <p className="text-xs sm:text-sm text-gray-500">Color: {item.selectedColor}</p>
          <p className="mt-2 font-bold text-sm sm:text-base">${item.price}</p>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-4">
        <FaTrash
          className="text-red-500 cursor-pointer"
          onClick={handleRemove}
        />

        <div className="flex items-center bg-gray-100 rounded-full px-3 py-1 sm:px-4 sm:py-2">
          <button
            className="px-2 text-lg"
            onClick={handleDecrease}
          >
            −
          </button>
          <span className="px-3 sm:px-4 text-sm sm:text-base">{item.quantity}</span>
          <button
            className="px-2 text-lg"
            onClick={handleIncrease}
          >
            +
          </button>
        </div>
      </div>

    </div>
  );
}

export default CartItem;
