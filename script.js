// =======================
// MENU NAVIGASI
// =======================

function showPage(pageId, element){

    document.querySelectorAll(".page").forEach(page=>{
        page.classList.remove("active-page");
    });

    document.getElementById(pageId)
    .classList.add("active-page");

    document.querySelectorAll(".menu").forEach(menu=>{
        menu.classList.remove("active");
    });

    element.classList.add("active");

}

// =======================
// CHART REALTIME
// =======================

const ctx = document.getElementById("trafficChart");

const labels = [];
const downloadData = [];
const uploadData = [];

const trafficChart = new Chart(ctx,{

    type:"line",

    data:{

        labels:labels,

        datasets:[

            {
                label:"Download",
                data:downloadData,
                borderColor:"#22c55e",
                backgroundColor:"rgba(34,197,94,0.2)",
                tension:0.4
            },

            {
                label:"Upload",
                data:uploadData,
                borderColor:"#3b82f6",
                backgroundColor:"rgba(59,130,246,0.2)",
                tension:0.4
            }

        ]

    },

    options:{

        responsive:true,

        plugins:{
            legend:{
                labels:{
                    color:"#fff"
                }
            }
        },

        scales:{

            x:{
                ticks:{
                    color:"#fff"
                }
            },

            y:{
                ticks:{
                    color:"#fff"
                }
            }

        }

    }

});

// =======================
// DASHBOARD DATA
// =======================

function updateDashboard(){

    const online =
    Math.floor(Math.random()*100)+150;

    const offline =
    Math.floor(Math.random()*30)+1;

    const download =
    Math.floor(Math.random()*500)+50;

    const upload =
    Math.floor(Math.random()*200)+20;

    document.getElementById("pppOnline")
    .innerText = online;

    document.getElementById("pppOffline")
    .innerText = offline;

    document.getElementById("downloadTraffic")
    .innerText = download + " Mbps";

    document.getElementById("uploadTraffic")
    .innerText = upload + " Mbps";

    const now = new Date();

    const time =
    now.getHours()+":"+
    now.getMinutes()+":"+
    now.getSeconds();

    labels.push(time);

    downloadData.push(download);

    uploadData.push(upload);

    if(labels.length > 15){

        labels.shift();

        downloadData.shift();

        uploadData.shift();

    }

    trafficChart.update();

}

// =======================
// PPP ACTIVE
// =======================

function loadPPPActive(){

    const body =
    document.getElementById("pppActiveBody");

    body.innerHTML = "";

    for(let i=1;i<=20;i++){

        body.innerHTML += `

        <tr>

            <td>eonet${i}</td>

            <td>10.10.10.${i}</td>

            <td>${Math.floor(Math.random()*24)}h</td>

            <td>${Math.floor(Math.random()*20)} GB</td>

            <td>${Math.floor(Math.random()*10)} GB</td>

            <td>

                <span class="badge-online">
                Online
                </span>

            </td>

        </tr>

        `;

    }

}

// =======================
// PPP OFFLINE
// =======================

function loadPPPOffline(){

    const body =
    document.getElementById("pppOfflineBody");

    body.innerHTML = "";

    for(let i=50;i<=60;i++){

        body.innerHTML += `

        <tr>

            <td>eonet${i}</td>

            <td>10.10.20.${i}</td>

            <td>

            ${Math.floor(Math.random()*120)}
            Menit Lalu

            </td>

            <td>

                <span class="badge-offline">
                Offline
                </span>

            </td>

        </tr>

        `;

    }

}

// =======================
// RESOURCE ROUTER
// =======================

function loadResource(){

    document.getElementById("cpuUsage")
    .innerText =
    Math.floor(Math.random()*70)+10 + "%";

    document.getElementById("ramUsage")
    .innerText =
    Math.floor(Math.random()*60)+20 + "%";

    document.getElementById("diskUsage")
    .innerText =
    Math.floor(Math.random()*40)+20 + "%";

    document.getElementById("uptime")
    .innerText =
    Math.floor(Math.random()*365) + " Hari";

}

// =======================
// INTERFACE
// =======================

function loadInterface(){

    const body =
    document.getElementById("interfaceBody");

    body.innerHTML = "";

    const interfaces = [

        "ether1",
        "ether2",
        "ether3",
        "sfp1",
        "pppoe-out1"

    ];

    interfaces.forEach(item=>{

        body.innerHTML += `

        <tr>

            <td>${item}</td>

            <td>

            ${Math.floor(Math.random()*1000)}
            Mbps

            </td>

            <td>

            ${Math.floor(Math.random()*500)}
            Mbps

            </td>

            <td>

                <span class="badge-online">
                Running
                </span>

            </td>

        </tr>

        `;

    });

}

// =======================
// LOG SYSTEM
// =======================

function loadLogs(){

    const body =
    document.getElementById("logBody");

    body.innerHTML = "";

    const aktivitas = [

        "PPP Login",
        "PPP Logout",
        "Interface Up",
        "Interface Down",
        "Queue Update",
        "System Backup"

    ];

    for(let i=0;i<20;i++){

        body.innerHTML += `

        <tr>

            <td>

            ${new Date().toLocaleTimeString()}

            </td>

            <td>

            ${
                aktivitas[
                Math.floor(
                Math.random()*aktivitas.length
                )]
            }

            </td>

            <td>

            Event Monitoring Router

            </td>

        </tr>

        `;

    }

}

// =======================
// LOAD DATA
// =======================

function loadAll(){

    updateDashboard();

    loadPPPActive();

    loadPPPOffline();

    loadResource();

    loadInterface();

    loadLogs();

}

// =======================
// AUTO REFRESH
// =======================

loadAll();

setInterval(()=>{

    loadAll();

},5000);