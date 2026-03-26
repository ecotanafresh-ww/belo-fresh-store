import { useState } from "react"; import { Card, CardContent } from "@/components/ui/card"; import { Button } from "@/components/ui/button"; import { Input } from "@/components/ui/input"; import { ShoppingCart } from "lucide-react";

const initialProducts = [ { id: 1, name: "Limes (1kg)", price: 120, image: "https://via.placeholder.com/150" }, { id: 2, name: "Watermelon (per piece)", price: 350, image: "https://via.placeholder.com/150" }, { id: 3, name: "Onions (1kg)", price: 90, image: "https://via.placeholder.com/150" }, ];

export default function BeloFreshStore() { const [products, setProducts] = useState(initialProducts); const [cart, setCart] = useState([]); const [newProduct, setNewProduct] = useState({ name: "", price: "" });

const addToCart = (product) => { setCart([...cart, product]); };

const total = cart.reduce((sum, item) => sum + item.price, 0);

const checkoutWhatsApp = () => { const message = Hello Belo Fresh, I want to order: ${cart .map((item) => item.name) .join(", ")} | Total: KES ${total}; window.open(https://wa.me/254700000000?text=${encodeURIComponent(message)}); };

const addProduct = () => { if (!newProduct.name || !newProduct.price) return; setProducts([ ...products, { id: Date.now(), name: newProduct.name, price: parseInt(newProduct.price), image: "https://via.placeholder.com/150", }, ]); setNewProduct({ name: "", price: "" }); };

return ( <div className="p-6"> <h1 className="text-3xl font-bold mb-2">Belo Fresh Market</h1> <p className="mb-6">Fresh farm produce delivered in Nairobi & Mombasa</p>

{/* Product List */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    {products.map((product) => (
      <Card key={product.id} className="rounded-2xl shadow">
        <CardContent className="p-4">
          <img src={product.image} className="rounded-xl mb-3" />
          <h2 className="text-xl font-semibold">{product.name}</h2>
          <p className="text-lg">KES {product.price}</p>
          <Button
            className="mt-3 w-full"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </Button>
        </CardContent>
      </Card>
    ))}
  </div>

  {/* Cart */}
  <div className="mt-8 p-4 border rounded-2xl">
    <h2 className="text-2xl font-bold flex items-center gap-2">
      <ShoppingCart /> Cart
    </h2>
    <p className="mt-2">Items: {cart.length}</p>
    <p>Total: KES {total}</p>
    <Button className="mt-3 w-full" onClick={checkoutWhatsApp}>
      Checkout via WhatsApp
    </Button>
  </div>

  {/* Admin Section */}
  <div className="mt-10 p-4 border rounded-2xl">
    <h2 className="text-xl font-bold mb-3">Admin - Add Product</h2>
    <Input
      placeholder="Product name"
      value={newProduct.name}
      onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
      className="mb-2"
    />
    <Input
      placeholder="Price"
      type="number"
      value={newProduct.price}
      onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
      className="mb-2"
    />
    <Button onClick={addProduct} className="w-full">
      Add Product
    </Button>
  </div>

  {/* M-Pesa Note */}
  <div className="mt-6 text-sm text-gray-500">
    M-Pesa integration can be added using Paybill/Till or APIs like Daraja.
  </div>
</div>

); }
