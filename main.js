function login(){
    const username = usernameInput.value
    console.log(username);
    localStorage.setItem("username", username);
    window.location = "index.html"
    
}