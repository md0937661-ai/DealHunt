fetch("http://localhost:5500/api/order/place", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    userId: "test1234",
    items: [{ name: "Test Shirt", new_price: 500, quantity: 1, image: "/test.jpg" }],
    amount: 500,
    address: { street: "123 Test", city: "Test City", state: "TS", zipcode: "12345", country: "Test" },
    paymentMethod: "online"
  })
})
.then(res => res.json().then(data => ({status: res.status, body: data})))
.then(console.log)
.catch(console.error);
