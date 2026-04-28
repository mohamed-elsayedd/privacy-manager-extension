let db;

let request = indexedDB.open("PrivacyManagerDB",1);

request.onupgradeneeded = function(event){
    db = event.target.result;

    if(!db.objectStoreNames.contains("reports")){
        db.createObjectStore("reports",{keyPath:"id", autoIncrement:true});
    }
};

request.onsuccess = function(event){
    db = event.target.result;
};

function saveReport(report){

    let transaction = db.transaction(["reports"],"readwrite");
    let store = transaction.objectStore("reports");
    store.add(report);
}