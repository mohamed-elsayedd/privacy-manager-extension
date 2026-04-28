const originalToDataURL = HTMLCanvasElement.prototype.toDataURL;

HTMLCanvasElement.prototype.toDataURL = function() {
    chrome.storage.local.set({fingerprintRisk:"High"});
    return originalToDataURL.apply(this, arguments);
};

// البحث عن privacy policy link داخل الصفحة
function findPrivacyPolicyLink(){

    let links = document.querySelectorAll("a");

    for(let link of links){

        let txt = link.innerText.toLowerCase();

        if(
            txt.includes("privacy") ||
            txt.includes("data policy") ||
            txt.includes("privacy policy")
        ){
            chrome.storage.local.set({
                privacyLink: link.href
            });
            return;
        }
    }
}

findPrivacyPolicyLink();