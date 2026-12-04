const API_URL = "https://n62fkghy4a.execute-api.us-east-2.amazonaws.com/default/visit";

function getVisitorId(): string {
    let visitorId = localStorage.getItem("JY03VisitorId");
    if (!visitorId) {
        visitorId = crypto.randomUUID();
        localStorage.setItem("JY03VisitorId", visitorId);
    }
    return visitorId;
}

export async function trackVisit() {
    try {
        await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                visitor: getVisitorId(),
                page: window.location.pathname
            })
        });
    } catch (error) {
        console.error(error);
    }
}
