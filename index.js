let Signup=()=>{
      

    let name= document.querySelector("#name").value.trim()
    let email= document.querySelector("#email").value.trim()
    let phone= document.querySelector("#phone").value.trim()
    let gender= document.querySelector("#gender").value.trim()
    let password= document.querySelector("#password").value.trim()

    let Errname= document.querySelector("#errname")

    localStorage.setItem("name", name)
    localStorage.setItem("email",email)
    localStorage.setItem("phone",phone)
    localStorage.setItem("gender",gender)
    localStorage.setItem("password",password)

    location.href="login.html"
    return false


}

let logout=()=>{
    localStorage.clear();
}


let Login=()=>{
   
       let email= document.querySelector("#email").value.trim()
       let password= document.querySelector("#password").value.trim()

       let Localemail= localStorage.getItem("email")
       let Localpass= localStorage.getItem("password")

       if(email==Localemail && password==Localpass){

           location.href="index.html"
           return false

       }
       else{
           alert("Inavlid Credentials")
           return false

       }




}
let Booking=()=>{
   
    if(localStorage.getItem("name")==null){
        alert("Please signup-first")
    }
    else{

    location.href="appoinment.html"
     
    }

}

   
VANTA.CELLS({
    el: ".hero",
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 200.00,
    minWidth: 200.00,
    scale: 1.00,
    color1: 0x18cdcd,
    color2: 0x34a4b3
  })