importScripts("trackerDetector.js");

chrome.webRequest.onBeforeRequest.addListener(
    function(details){

        for(let tracker of knownTrackers){

            if(details.url.includes(tracker)){

                chrome.storage.local.get(["blockedTrackers"], function(data){

                    let blocked = data.blockedTrackers || [];
                    blocked.push(details.url);

                    chrome.storage.local.set({
                        blockedTrackers: blocked
                    });
                });

                console.log("Tracker Detected: " + details.url);
            }
        }
    },
    {urls:["<all_urls>"]}
);