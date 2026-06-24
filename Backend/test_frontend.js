fetch("http://localhost:5500/api/order/place", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    userId: "user_2",
    items: [{ id: 1, name: "Product", new_price: 100, old_price: 200, size: "M", color: "Black", quantity: 1, image: "/product.jpg" }],
    address: { firstName: "Test", lastName: "Test", email: "test@test.com", phone: "12345", street: "Street", city: "City", state: "State", zipcode: "12345", country: "Country", paymentMethod: "cod" },
    amount: 100.50,
    paymentMethod: "cod"
  })
}).then(res => res.json().then(data => ({status: res.status, body: data}))).then(console.log).catch(console.error);
