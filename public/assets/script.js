// const THRESHOLD_PM25 = 100;

// async function fetchData() {
//     for (let node = 1; node <= 2; node++) {
//         // Correct endpoints based on server.js
//         const res = await fetch(node === 1 ? '/sensor_data1' : '/sensor_data2');
//         const data = await res.json();

//         // Update HTML elements
//         document.getElementById(`temp${node}`).innerText = data.temperature || 0;
//         document.getElementById(`hum${node}`).innerText = data.humidity || 0;
//         document.getElementById(`pm${node}`).innerText = data["pm 2.5"] || 0;

//         const statusEl = document.getElementById(`status${node}`);
//         if (data["pm 2.5"] > THRESHOLD_PM25) {
//             statusEl.innerText = "Warning!";
//             statusEl.style.color = "red";
//         } else {
//             statusEl.innerText = "Normal";
//             statusEl.style.color = "green";
//         }
//     }
// }

// // Update every 2 seconds
// setInterval(fetchData, 2000);
// fetchData();








// const THRESHOLD = 100;

// async function fetchData(node) {
//     const res = await fetch(`/sensor_data/${node}`);
//     const data = await res.json();

//     if (!data) return;

//     document.getElementById(`temp${node}`).innerText = data.temperature || "--";
//     document.getElementById(`hum${node}`).innerText = data.humidity || "--";
//     document.getElementById(`pm${node}`).innerText = data.pm25 || "--";

//     const status = document.getElementById(`status${node}`);
//     const sprinkler = document.getElementById(`sprinkler${node}`);
//     const alertBox = document.getElementById("alertBox");

//     if (data.pm25 > THRESHOLD) {
//         status.innerText = "High Pollution";
//         status.className = "danger";
//         sprinkler.innerText = "ON";
//         alertBox.innerText = "⚠️ Pollution level high! Sprinkler Activated!";
//         alertBox.style.color = "red";
//     } else {
//         status.innerText = "Air Quality Normal";
//         status.className = "normal";
//         sprinkler.innerText = "OFF";
//         alertBox.innerText = "✅ Air quality is safe.";
//         alertBox.style.color = "green";
//     }
// }

// function loadData() {
//     fetchData(1);
//     fetchData(2);
// }

// setInterval(loadData, 3000);
// loadData();



















// Script.js






// const THRESHOLD = 100;

// async function fetchData(node) {

//     const temp = document.getElementById(`temp${node}`);
//     const hum = document.getElementById(`hum${node}`);
//     const pm = document.getElementById(`pm${node}`);

//     if(!temp || !hum || !pm) return; // agar dashboard page nahi hai to code run nahi karega

//     const res = await fetch(`/sensor_data/${node}`);
//     const data = await res.json();

//     if (!data) return;

//     temp.innerText = data.temperature || "--";
//     hum.innerText = data.humidity || "--";
//     pm.innerText = data.pm25 || "--";

//     const status = document.getElementById(`status${node}`);
//     const sprinkler = document.getElementById(`sprinkler${node}`);
//     const alertBox = document.getElementById("alertBox");

//     if (data.pm25 > THRESHOLD) {

//         status.innerText = "High Pollution";
//         status.className = "danger";

//         sprinkler.innerText = "ON";

//         alertBox.innerText = "⚠️ Pollution level high! Sprinkler Activated!";
//         alertBox.style.color = "red";

//     } else {

//         status.innerText = "Air Quality Normal";
//         status.className = "normal";

//         sprinkler.innerText = "OFF";

//         alertBox.innerText = "✅ Air quality is safe.";
//         alertBox.style.color = "green";
//     }
// }

// function loadData(){

//     fetchData(1);
//     fetchData(2);

// }

// setInterval(loadData,3000);
// loadData();
































// const THRESHOLD = 100;

// async function fetchData(node){
//     const temp = document.getElementById(`temp${node}`);
//     const hum = document.getElementById(`hum${node}`);
//     const pm = document.getElementById(`pm${node}`);
//     if(!temp || !hum || !pm) return;

//     const res = await fetch(`/sensor_data/${node}`);
//     const data = await res.json();

//     if(!data) return;

//     temp.innerText = data.temperature || "--";
//     hum.innerText = data.humidity || "--";
//     pm.innerText = data.pm25 || "--";

//     const status = document.getElementById(`status${node}`);
//     const sprinkler = document.getElementById(`sprinkler${node}`);
//     const alertBox = document.getElementById("alertBox");

//     if(data.pm25 > THRESHOLD){
//         status.innerText = "High Pollution";
//         status.className = "danger";
//         sprinkler.innerText = "ON";
//         alertBox.innerText = "⚠️ Pollution level high! Sprinkler Activated!";
//         alertBox.style.color = "red";
//     } else {
//         status.innerText = "Air Quality Normal";
//         status.className = "normal";
//         sprinkler.innerText = "OFF";
//         alertBox.innerText = "✅ Air quality is safe.";
//         alertBox.style.color = "green";
//     }
// }

// function loadData(){
//     fetchData(1);
//     fetchData(2);
// }

// setInterval(loadData, 3000);
// loadData();



































































// const THRESHOLD = 100;

// async function fetchData(node){
//     const temp = document.getElementById(`temp${node}`);
//     const hum = document.getElementById(`hum${node}`);
//     const pm = document.getElementById(`pm${node}`);
//     if(!temp || !hum || !pm) return;

//     const res = await fetch(`/sensor_data/${node}`);
//     const data = await res.json();
//     if(!data) return;

//     temp.innerText = data.temperature || "--";
//     hum.innerText = data.humidity || "--";
//     pm.innerText = data.pm25 || "--";

//     const status = document.getElementById(`status${node}`);
//     const sprinkler = document.getElementById(`sprinkler${node}`);
//     const alertBox = document.getElementById("alertBox");

//     if(data.pm25 > THRESHOLD){
//         status.innerText = "High Pollution";
//         status.className = "danger";
//         sprinkler.innerText = "ON";
//         alertBox.innerText = "⚠️ Pollution level high! Sprinkler Activated!";
//         alertBox.style.color = "red";
//     } else {
//         status.innerText = "Air Quality Normal";
//         status.className = "normal";
//         sprinkler.innerText = "OFF";
//         alertBox.innerText = "✅ Air quality is safe.";
//         alertBox.style.color = "green";
//     }
// }

// function loadData(){
//     fetchData(1);
//     fetchData(2);
// }

// setInterval(loadData, 3000);
// loadData();
















const THRESHOLD = 100;

async function fetchData(node){
    const temp = document.getElementById(`temp${node}`);
    const hum = document.getElementById(`hum${node}`);
    const pm = document.getElementById(`pm${node}`);
    const status = document.getElementById(`status${node}`);
    const sprinkler = document.getElementById(`sprinkler${node}`);
    // Ab ye specific node ka alert box pakdega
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
            status.className = "danger"; // Make sure your CSS has .danger { color: red; }
            sprinkler.innerText = "ON";
            sprinkler.style.color = "red";
            alertBox.innerText = `⚠️ Node ${node}: High Pollution! Sprinkler Activated!`;
            alertBox.style.color = "red";
        } else {
            status.innerText = "Air Quality Normal";
            status.className = "normal"; // Make sure your CSS has .normal { color: green; }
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








