import API from "./services/api";

function App() {

  const registerUser = async () => {
    try {
      await API.post("/users/register", {
        name: "Sree",
        email: "sree@gmail.com",
        password: "1234"
      });

      alert("User Registered!");
    } catch (error) {
      console.error(error);
      alert("Error registering user");
    }
  };

  const addProduct = async () => {
    try {
      await API.post("/products", {
        name: "Shoes",
        price: 999,
        image: "shoe.jpg"
      });

      alert("Product Added!");
    } catch (error) {
      console.error(error);
      alert("Error adding product");
    }
  };

  const placeOrder = async () => {
    try {
      await API.post("/orders", {
        userId: "123",
        productName: "Shoes",
        price: 999
      });

      alert("Order Placed!");
    } catch (error) {
      console.error(error);
      alert("Error placing order");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>E-Commerce App</h1>

      <button onClick={registerUser}>Register User</button>
      <br /><br />

      <button onClick={addProduct}>Add Product</button>
      <br /><br />

      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
}

export default App;