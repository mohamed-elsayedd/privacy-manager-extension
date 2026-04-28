function listCookies(){

    chrome.cookies.getAll({}, function(cookies){

        let output = "<b>Cookies Found:</b><br><br>";

        cookies.forEach(cookie => {
            output += cookie.name + " - " + classifyCookie(cookie) + "<br>";
        });

        document.getElementById("result").innerHTML = output;
    });

}

function classifyCookie(cookie){

    if(cookie.domain.includes("doubleclick") || cookie.name.includes("_ga")){
        return "Tracking Cookie";
    }

    if(cookie.session){
        return "Session Cookie";
    }

    return "Essential Cookie";
}