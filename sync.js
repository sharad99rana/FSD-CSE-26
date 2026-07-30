function register(){
    setTimeout(() => {
        console.log("register here");
    },10000)
}
function login(){
    setTimeout(() => {
    console.log("login here");
},5000)
}
function getData(){
    setTimeout(() => {
    console.log("fetch data from DB");
},4000)
}
function displayData(){
    setTimeout(() => {
    console.log("display data on UI");
},3000)
}
register(
    ()=>{
    login(
        ()=>{
            getData(
                ()=>{
                    displayData();
                });
        });
    });       
console.log("display the data on UI");