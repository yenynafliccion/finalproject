function confirm(){
    const name =document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    
    if (name ==='', email==='',phone==='') {
        alert("Please provide all required inputs.");
        return;
    }
    alert("Submitted Successfully!")
}
