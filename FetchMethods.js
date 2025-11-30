//GET method

// let url="http://localhost:3000/Students"
// let options={
//     "method":"GET",
// }
// fetch(url,options).then(res=>res.json()).then(data=>{
//     for( i=0;i<data.length;i++){
//        console.log( data[i]);
//     }
// })

// POST method

// let url="http://localhost:3000/Students"
// let options={
//     "method":"POST",
//     "headers":{
//         "Content-Type":"application/json",
//     },
//     "body":JSON.stringify(
//         {
//           "id":"2",
//           "name":"Santhosh"
//         }
//     )
// }
// fetch(url,options).then(res=>{
//     if(res.ok){
//         console.log(res.status,res.statusText);  
//     }
//     else{
//         console.log("Something went wrong");
//     }
// }
// ).catch(data=>console.log(data)
// )

//POST ALL

// let url = "http://localhost:3000/Students";
// let students=[
//     {
//         "id":"3",
//         "name":"Ronaldo"
//     },
//     {
//         "id":"4",
//         "name":"Warner"
//     }
// ]
// students.forEach((stu)=>{
//     let options={
//         "method": "POST",
//         "headers":{
//             "Content-Type":"application/json"
//         },
//         "body":JSON.stringify(stu)
//     }
//     fetch(url,options).then(res=>{
//         if(res.ok){
//             console.log(res.status,res.statusText);
//         } else {
//             console.log("Something went wrong");
//         }
//     }).catch(err => console.log(err));
// })

// DELETE

// let url="http://localhost:3000/Students/2"
// let options = {
//     "method": "DELETE",
// };
// fetch(url, options).then(res => {
//     if(res.ok){
//         console.log(res.status,res.statusText);
//     } else {
//         console.log("Something went wrong");
//     }
// }).catch(err => console.log(err));

// PUT

// let url = "http://localhost:3000/Students/3"
// let options={
//     "method":"PUT",
//     "headers":{
//         "Content-Type": "application/json"
//     },
//     "body":JSON.stringify({
//         "id": "3",
//         "name": "Cristiano Ronaldo"  
//     })
// }
// fetch(url,options)
// .then(res=>{
//     if(res.ok){
//         console.log(res.status,res.statusText);
//     }
//     else{
//         console.log("Something went wrong");
//     }
// }).catch(err => console.log(err));

// PATCH

// let url="http://localhost:3000/Students/4";
// let options={
//     "method":"PATCH",
//     "headers":{
//         "Content-Type": "application/json"
//     },
//     "body": JSON.stringify({
//         "name": "David Warner"
//     })
// }
// fetch(url, options).then(res=>{
//     if(res.ok){
//         console.log(res.status,res.statusText);
//     } 
//     else{
//         console.log("Something went wrong");
//     }
// }).catch(err => console.log(err))
