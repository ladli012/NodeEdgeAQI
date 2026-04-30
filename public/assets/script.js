const THRESHOLD = 5;

async function fetchData(node){
    const temp = document.getElementById(`temp${node}`);
    const hum = document.getElementById(`hum${node}`);
    const pm = document.getElementById(`pm${node}`);
    const status = document.getElementById(`status${node}`);
    const sprinkler = document.getElementById(`sprinkler${node}`);
    
    const alertBox = document.getElementById(`alertBox${node}`); 

    if(!temp || !hum || !pm || !alertBox) return;

    try {
        const res = await fetch(`/sensor_data/${node}`);
        const data = await res.json();
        
        if(!data || Object.keys(data).length === 0) return;

        temp.innerText = data.temperature || "--";
        hum.innerText = data.humidity || "--";
        pm.innerText = data.pm25 || "--";

        if(data.pm25 > THRESHOLD){
            status.innerText = "High Pollution";
            status.className = "danger"; 
            sprinkler.innerText = "ON";
            sprinkler.style.color = "red";
            alertBox.innerText = `⚠️ Node ${node}: High Pollution! Sprinkler Activated!`;
            alertBox.style.color = "red";
        } else {
            status.innerText = "Air Quality Normal";
            status.className = "normal"; 
            sprinkler.innerText = "OFF";
            sprinkler.style.color = "green";
            alertBox.innerText = `✅ Node ${node}: Air quality is safe.`;
            alertBox.style.color = "green";
        }
    } catch (err) {
        console.error("Error fetching data:", err);
    }
}

function loadData(){
    fetchData(1);
    fetchData(2);
}

setInterval(loadData, 3000);
loadData();

































































