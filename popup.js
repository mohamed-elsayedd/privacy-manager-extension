document.addEventListener("DOMContentLoaded", function(){

    chrome.storage.local.get(["blockedTrackers"], function(data){
        let trackers = data.blockedTrackers || [];
        document.getElementById("trackers").innerText = trackers.length;
    });

    chrome.cookies.getAll({}, function(cookies){
        document.getElementById("cookies").innerText = cookies.length;
    });

    chrome.storage.local.get(["fingerprintRisk"], function(data){
        document.getElementById("fingerprint").innerText = data.fingerprintRisk || "Low";
    });

});

document.getElementById("viewTrackers").addEventListener("click", function(){

    chrome.storage.local.get(["blockedTrackers"], function(data){

        let trackers = data.blockedTrackers || [];

        if(trackers.length === 0){
            document.getElementById("result").innerHTML = "No trackers detected yet.";
        }else{
            document.getElementById("result").innerHTML =
                "<b>Detected Trackers:</b><br><br>" + trackers.join("<br>");
        }
    });

});

document.getElementById("manageCookies").addEventListener("click", function(){
    listCookies();
});

document.getElementById("generateGDPR").addEventListener("click", function(){
    let template = generateSAR("user@email.com", "Target Company");
    document.getElementById("result").innerText = template;
});

document.getElementById("analyzePolicy").addEventListener("click", function(){

    chrome.storage.local.get(["privacyLink"], function(storage){

        let policyURL = storage.privacyLink;

        if(!policyURL){
            document.getElementById("result").innerHTML = "No Privacy Policy link found on this website.";
            return;
        }

        fetch(policyURL)
        .then(response => response.text())
        .then(policyText => {

            fetch("http://127.0.0.1:5000/analyze", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({text: policyText})
            })
            .then(response => response.json())
            .then(data => {

                saveReport({
                    grade: data.grade,
                    issues: data.issues.join(", "),
                    date: new Date().toLocaleString()
                });

                document.getElementById("grade").innerText = data.grade;

                let output = "<b>Privacy Analysis Result:</b><br><br>";
                output += "Grade: " + data.grade + "<br><br>";
                output += "Issues Found:<br>";

                data.issues.forEach(issue => {
                    output += "- " + issue + "<br>";
                });

                document.getElementById("result").innerHTML = output;
            });

        });

    });

});