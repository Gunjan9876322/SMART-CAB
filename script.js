import { db } from "./firebase.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

function bookRide() {
  const pickup = document.getElementById("pickup").value;
  const drop = document.getElementById("drop").value;
  const cabType = document.getElementById("cabType").value;
  const distance = parseFloat(document.getElementById("distance").value);

  if (!pickup || !drop || isNaN(distance)) {
    alert("Please fill all fields!");
    return;
  }

  let rate = cabType === "Mini" ? 10 : cabType === "Sedan" ? 15 : 20;
  let baseFare = 50;
  let surge = Math.random() < 0.3 ? 1.5 : 1;
  let total = baseFare + distance * rate * surge;
  let driver = ["Amit", "Riya", "Karan", "Sneha"][Math.floor(Math.random() * 4)];

  document.getElementById("result").innerHTML =
    `<b>Ride Confirmed!</b><br>Driver: ${driver}<br>Fare: ₹${total.toFixed(2)}<br>From: ${pickup}<br>To: ${drop}`;

  addDoc(collection(db, "bookings"), {
    pickup,
    drop,
    cabType,
    distance,
    fare: total,
    driver,
    date: new Date()
  });
}
