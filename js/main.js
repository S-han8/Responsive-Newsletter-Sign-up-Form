function validate(){


    var email= document.getElementById("email").value;
    var result= document.getElementById("result");

    result.setAttribute("class","new")


    if(email==""){
        result.innerHTML="Enter your email please";
        return false;
    }else if(email.indexOf("@",3) ==-1 && email.indexOf(".com") ==-1){
        result.innerHTML="Enter your email correctly";
        return false;
    }
}