            // TASK 40 //

// let item = Number(prompt(
//     "Enter item number to know meal price:"));
// switch (item) {
//     case 1: alert("Burger: Rs. 500"); break;
//     case 2: alert("Pizza: Rs. 1200"); break;
//     case 3: alert("Biryani: Rs. 300"); break;
//     case 4: alert("Zinger: Rs. 600"); break;
//     default: alert("Invalid Selection!");
// }

            // TASK 41 //

// let i = 1;
// while (i <= 20) {
//     console.log(i);
//     i++;
// }

            // TASK 42 //

// let password;
// do {
//     password = prompt("Enter password:");
// } while (password !== "12345");
// alert("Correct Password!");

            // TASK 43 //

// alert("Welcome to my website!");

            // TASK 44 //

// document.getElementById("link").addEventListener("click", function(event) {
// event.preventDefault();
// alert("Link clicked!");
// });

            // TASK 45 //

// document.getElementById("btn").addEventListener("click", function() {
//     document.getElementById("message").innerHTML = "Welcome to JavaScript!";
// });

            // Mini-Assignment A (Chapters 40–45): //

// var total = 0;
// var orders = "";
// var count = 0;

// document.getElementById("order").addEventListener("click", function() {
//     var choice = document.getElementById("menu").value;

//     switch(choice) {
//         case "Pizza": total += 500; break;
//         case "Burger": total += 300; break;
//         case "Fries": total += 150; break;
//     }

//     orders += choice + ", ";
//     count++;
// });

// document.getElementById("finish").addEventListener("click", function() {
//     var i = 0;
//     var summary = "";

//     while(i <= count) {
//         summary += orders.split(", ")[i] + "<br>";
//         i++;
//     }

//     document.getElementById("result").innerHTML =
//         "Your Orders is:" + summary + "Total: Rs. " + total;
// });

            // TASK 46 //

// var box = document.getElementById("box");

// box.addEventListener("mouseover", function() {
//     box.style.backgroundColor = "red";
// });

// box.addEventListener("mouseout", function() {
//     box.style.backgroundColor = "blue";
// });

            // TASK 47 //

// document.getElementById("name").addEventListener("input", function() {
//     document.getElementById("result").innerHTML = this.value;
// });

            // TASK 48 //

// var myInput = document.getElementById("name");

// myInput.addEventListener("focus", function() {
//     myInput.style.border = "2px solid green";
// });

// myInput.addEventListener("blur", function() {
//     if(myInput.value === "") {
//         document.getElementById("error").innerHTML = "Field is required!";
//     } else {
//         document.getElementById("error").innerHTML = "";
//     }
// });

            // TASK 49 //

// document.getElementById("submit").addEventListener("click", function() {
// var name = document.getElementById("name").value;
// var email = document.getElementById("email").value;
// var password = document.getElementById("password").value;

// document.getElementById("result").innerHTML =
// name + "<br>" + email + "<br>" + password;
// });

            // TASK 50 //

// document.getElementById("update").addEventListener("click", function() {
//     document.getElementById("name").value = "Hasnain";
// });

            // Mini-Assignment B (Chapters 46–50) //

// var userName = document.getElementById("name");
// var email = document.getElementById("email");
// var password = document.getElementById("password");
// var form = document.getElementById("myForm");

// [userName, email, password].forEach(function(field) {

//     field.addEventListener("focus", function() {
//         field.style.border = "2px solid green";
//     });

//     field.addEventListener("blur", function() {
//         if (field.value === "") {
//             field.style.border = "2px solid red";
//         } else {
//             field.style.border = "2px solid green";
//         }
//     });

// });

// userName.addEventListener("input", function() {
//     document.getElementById("preview").innerText =
//         "Your Name: " + userName.value;
// });

// form.addEventListener("submit", function(event) {

//     event.preventDefault();

//     if (userName.value === "" || email.value === "" || password.value === "") {
//         alert("Please fill all fields!");
//         return;
//     }

//     document.getElementById("result").innerHTML =
//         "<h3>Registration Summary</h3>" +
//         "Name: " + userName.value + "<br>" +
//         "Email: " + email.value;

//     alert("Registration Successful!");

// });

// form.addEventListener("reset", function() {

//     document.getElementById("preview").innerText =
//         "Your name will appear here";

//     document.getElementById("result").innerHTML = "";

// });

            // TASK 51 //

// var para = document.getElementById("para");
// var btn = document.getElementById("btn");

// console.log(para.innerText);

// btn.addEventListener("click", function() {
//     para.innerText = "This is my updated paragraph!";
// });

            // TASK 52 //

// var para = document.getElementsByTagName("p");

// console.log(para[0].innerText);
// console.log(para[1].innerText);
// console.log(para[2].innerText);

// document.getElementById("btn").addEventListener("click", function() {

//     para[0].innerText = "First Paragraph Updated!";

// });

            // TASK 53 //

// var heading = document.getElementById("heading");

// console.log(heading);
// console.log(heading.innerText);

// var para = document.getElementsByTagName("p");

// console.log(para);
// console.log(para[0].innerText);
// console.log(para[1].innerText);
// console.log(para[2].innerText);

            // TASK 54 //

// var parent = document.getElementById("parent");

// var child = parent.children;

// for (var i = 0; i < child.length; i++) {
//     console.log(child[i].innerText);
// }

            // TASK 55 //

// var item = document.getElementById("item");

// var previous = item.previousElementSibling;
// var next = item.nextElementSibling;

// document.getElementById("result").innerText =
//     "Previous: " + previous.innerText +
//     " | Next: " + next.innerText;

            // Mini-Assignment C (Chapters 51–55): //

// var questions = document.getElementsByClassName("question");

// for (var i = 0; i < questions.length; i++) {

//     questions[i].addEventListener("click", function() {

//         var parent = this.parentElement;
//         var answer = this.nextElementSibling;

//         if (answer.style.display === "none") {
//             answer.style.display = "block";
//         } else {
//             answer.style.display = "none";
//         }

//         console.log(parent);
//         console.log(answer.innerText);

//     });
// }

            // TASK 56 //

// var paragraph = document.getElementById("child");

// var parent = paragraph.parentElement;
// var grandparent = parent.parentElement;

// console.log("Parent:", parent);
// console.log("Grandparent:", grandparent);

            // TASK 57 //

// var button = document.querySelector(".buy");

// button.addEventListener("click", function() {

//     var card = this.parentElement;

//     var title = card.querySelector(".title").innerText;
//     var price = card.querySelector(".price").innerText;

//     document.getElementById("result").innerText = 
//     "Product: " + title + " | Price: " + price;

// });

            // TASK 58 //

// var list = document.getElementById("list");

// console.log("First Child:", list.firstChild);

// console.log("Last Child:", list.lastChild);

// console.log("All Child Nodes:", list.childNodes);

// console.log("First Element:", list.firstElementChild);

// console.log("Last Element:", list.lastElementChild);

            // TASK 59 //

// var items = document.querySelectorAll("#menu li");

// items.forEach(function(item) {

//     item.addEventListener("click", function() {

//         var siblings = this.parentElement.children;

//         for (var i = 0; i < siblings.length; i++) {
//             siblings[i].style.backgroundColor = "white";
//             siblings[i].style.color = "black";
//         }

//         this.style.backgroundColor = "blue";
//         this.style.color = "white";

//         console.log(siblings);

//     });

// });

            // TASK 60 //

// var second = document.getElementById("second");

// var parent = second.parentElement;

// var children = parent.children;

// var previous = second.previousElementSibling;
// var next = second.nextElementSibling;

// parent.querySelector("h2").innerText = "DOM Practice";

// previous.innerText = "HTML Updated";
// second.innerText = "CSS Updated";
// next.innerText = "JavaScript Updated";

// document.getElementById("update").addEventListener("click", function() {
//     second.innerText = "CSS Changed Successfully!";
// });

            // Mini-Assignment D (Chapters 56–60): //

// var buttons = document.querySelectorAll(".add");

// var cart = document.getElementById("cart");

// buttons.forEach(function(button) {

//     button.addEventListener("click", function() {

//         // Parent access
//         var card = this.parentElement;

//         // Children access
//         var children = card.children;

//         // Product information
//         var name = card.querySelector(".name").innerText;
//         var price = card.querySelector(".price").innerText;

//         // Sibling access
//         var previous = this.previousElementSibling;
//         var next = card.nextElementSibling;

//         // Cart summary
//         var item = document.createElement("p");

//         item.innerText = name + " - Rs. " + price;

//         cart.appendChild(item);

//         console.log("Children:", children);
//         console.log("Previous:", previous);
//         console.log("Next:", next);

//     });

// });
