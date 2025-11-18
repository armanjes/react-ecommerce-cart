import { useCart } from "../Context/CartContext";
import { Button } from "@heroui/react";

export default function CartPage() {
  const { cart, setCart, deleteProduct, incrementQty, decrementQty, subTotal } =
    useCart();

  const shippingCost = 0;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="w-[97%] sm:w-[90%] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* LEFT SIDE — Cart Items */}
        <div className="md:col-span-2 bg-white p-2 sm:p-6 rounded-2xl shadow-sm border border-gray-200">
          <h2 className="text-2xl font-semibold mb-6">Your Cart</h2>

          {cart.length === 0 && (
            <p className="text-gray-500 text-center py-10">
              Your cart is empty.
            </p>
          )}

          <div className="flex flex-col gap-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-start gap-4 border-b pb-6 last:border-none"
              >
                {/* Product Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-24 h-24 object-cover rounded-xl border"
                />

                {/* Product Details */}
                <div className="flex-1">
                  <h3 className="font-medium text-lg">{item.title}</h3>
                  <p className="text-gray-500 mt-1">${item.price}</p>

                  {/* Quantity + Remove */}
                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center border rounded-lg p-1">
                      <Button
                        size="sm"
                        isDisabled={item.qty === 1}
                        onClick={() => decrementQty(item.id)}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="size-6"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 12h14"
                          />
                        </svg>
                      </Button>
                      <span className="px-4">{item.qty}</span>
                      <Button
                        size="sm"
                        isDisabled={item.qty === 4}
                        onClick={() => incrementQty(item.id)}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="size-6"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 4.5v15m7.5-7.5h-15"
                          />
                        </svg>
                      </Button>
                    </div>

                    <Button
                      size="sm"
                      color="danger"
                      onClick={() => deleteProduct(item.id)}
                      className=" text-sm font-medium hover:underline cursor-pointer "
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="size-6"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                        />
                      </svg>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE — Order Summary */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 h-fit">
          <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

          <div className="flex justify-between text-gray-600 mb-2">
            <span>Subtotal</span>
            <span>$ {subTotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-gray-600 mb-2">
            <span>Shipping</span>
            <span>{shippingCost === 0 ? "Free" : `$ ${shippingCost}`}</span>
          </div>

          <div className="flex justify-between font-semibold text-lg mt-4 mb-6">
            <span>Total</span>
            <span>
              $ {(subTotal === 0 ? 0 : subTotal + shippingCost).toFixed(2)}
            </span>
          </div>

          <Button
            onClick={() => setCart([])}
            isDisabled={subTotal === 0}
            color="primary"
            className="w-full text-white font-semibold"
          >
            Checkout
          </Button>
        </div>
      </div>
    </div>
  );
}
