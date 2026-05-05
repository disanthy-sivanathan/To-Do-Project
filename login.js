document.querySelector("form").addEventListener("submit",function(login){
    login.preventDefault();


    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let errorMsg = document.getElementById("errorMsg");

    //simple validation
    if(username ==="" || password ===""){
        errorMsg.textContent ="please fill all fields!";
        return;
    }

    if(username === "Disa" && password === "1234"){
        errorMsg.textContent = "Login successful!";

        window.location.href ="todo.html";
    }else{
        errorMsg.textContent ="Invalid username or password";
    }
});                  

