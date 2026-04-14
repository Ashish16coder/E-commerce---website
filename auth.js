function registerUser(name,email,password){
    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push({name,email,password});
    localStorage.setItem("users", JSON.stringify(users));

    return "Registered ✅";
}

function loginUser(email,password){
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u=>u.email===email && u.password===password);

    if(!user) return "Invalid ❌";

    localStorage.setItem("loggedInUser", JSON.stringify(user));
    return "Login success ✅";
}