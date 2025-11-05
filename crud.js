let fetchData=async()=>{
   

   
    let api="http://localhost:3000/Hospital"

   let res=await fetch( api , { method:"GET" }  )

   let data =await res.json()

   console.log(data);  

   let Show=document.querySelector("#display")

   data.map((e)=>{

      Show.innerHTML+= `  
      
          <tr> 
             <td> ${e.name}  </td>
             <td> ${e.email}  </td>
             <td> ${e.phone}  </td>
             <td> ${e.doctor}  </td>
             <td> ${e.date}  </td>
             <td> ${e.time}  </td>
             <td> ${e.message}  </td>
              
             <td onclick="del('${e.id}')"> Cancel  </td>
          


          </tr>
              
      `

   })

   
  }





    let del=(id)=>{
 
       try{

         let api = `http://localhost:3000/Hospital/${id}`

       fetch(api,{method:"DELETE"})
       }
       catch{(err)=>{

          console.log("Server Error");
          

       }}

   

    }



let Book=()=>{

 let Name= document.querySelector("#name").value.trim()
 let Email= document.querySelector("#email").value.trim()
 let Phone= document.querySelector("#phone").value.trim()
 let Doctor= document.querySelector("#doctor").value.trim()
 let Date= document.querySelector("#date").value.trim()
 let Time= document.querySelector("#time").value.trim()
 let Message= document.querySelector("#message").value.trim()

  
    let api="http://localhost:3000/Hospital"

    fetch(api,  {
      method:"POST",
      headers:{
        
       "Content-type":"application/json" 

      },

      body: JSON.stringify(  {
       
           name:Name,
           email:Email,
           phone:Phone,
           
           doctor:Doctor,
           date:Date,
           time:Time,
           message:Message,
           


      } )

    }  )
   
   


    location.href="crud.html"
    return false
      

}
