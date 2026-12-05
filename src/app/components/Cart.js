
export default function Cart({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemove,
}) {
  if (!isOpen) return null;

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
      />

      <div className="relative flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#111] p-6">

        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <h2 className="text-xl font-medium text-white">
            Your Shopping Bag
          </h2>

          <button
            onClick={onClose}
            className="text-2xl text-gray-400 hover:text-white"
          >
            &times;
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6">
          {cart.length === 0 ? (
            <p className="py-12 text-center text-gray-400">
              Your shopping bag is empty.
            </p>
          ) : (
            <div className="space-y-6">
              {cart.map((item) => {
                const key = item.cartKey || `${item.id}-default`;

                return (
                  <div key={key} className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-28 w-24 object-cover"
                    />

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="text-sm text-white">
                          {item.name}
                        </h3>

                        <p className="mt-2 text-xs text-gray-400">
                          Size: {item.size || "Not selected"}
                        </p>

                        <p className="mt-2 text-sm text-gray-400">
                          ₱{item.price.toFixed(2)}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => onUpdateQuantity(key, -1)}
                          className="text-gray-400 hover:text-white"
                        >
                          −
                        </button>

                        <span className="text-sm text-white">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => onUpdateQuantity(key, 1)}
                          className="text-gray-400 hover:text-white"
                        >
                          +
                        </button>

                        <button
                          onClick={() => onRemove(key)}
                          className="ml-auto text-xs text-red-400 hover:text-red-300"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="border-t border-white/10 pt-6">
          <div className="mb-5 flex justify-between text-white">
            <span>Total</span>
            <span className="font-semibold">
              ₱{total.toFixed(2)}
            </span>
          </div>

          {cart.length === 0 ? (
            <button
              disabled
              className="w-full bg-white py-4 text-xs font-bold uppercase tracking-widest text-black opacity-40"
            >
              Proceed to Checkout
            </button>
          ) : (
            <a
              href="/checkout"
              onClick={onClose}
              className="block w-full bg-white py-4 text-center text-xs font-bold uppercase tracking-widest text-black transition hover:bg-gray-300"
            >
              Proceed to Checkout
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
