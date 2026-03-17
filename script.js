let video = document.getElementById("video")

// CAMERA
async function startCamera(){

try{

const stream = await navigator.mediaDevices.getUserMedia({video:true})
video.srcObject = stream

}catch(err){

alert("Camera not working. Allow permission!")

}

}

// ANALYZE (Emotion Simulation)
function analyze(){

let emotions = ["Happy","Neutral","Stressed"]
let emotion = emotions[Math.floor(Math.random()*3)]

document.getElementById("emotion").innerText =
"Emotion: " + emotion

calculateLevels(emotion)

}

// CALCULATE VALUES
function calculateLevels(emotion){

let stress, energy, focus, study, breakTime

if(emotion==="Happy"){

stress="Low"
energy="High"
focus="High"

study="Study 30 mins"
breakTime="Break 5 mins"

document.body.style.background =
"linear-gradient(135deg,#a1ffce,#faffd1)"

}

else if(emotion==="Neutral"){

stress="Medium"
energy="Medium"
focus="Medium"

study="Study 20 mins"
breakTime="Break 5 mins"

document.body.style.background =
"linear-gradient(135deg,#d4fc79,#96e6a1)"

}

else{

stress="High"
energy="Low"
focus="Low"

study="Study 10 mins"
breakTime="Break 10 mins"

document.body.style.background =
"linear-gradient(135deg,#ff9a9e,#fecfef)"

}

document.getElementById("stress").innerText = stress
document.getElementById("energy").innerText = energy
document.getElementById("focus").innerText = focus

document.getElementById("studyPlan").innerText =
study + " | " + breakTime

}

// PDF ANALYZER
document.getElementById("pdfFile").addEventListener("change", async function(){

let file = this.files[0]

if(!file){
return
}

let reader = new FileReader()

reader.onload = async function(){

let typedarray = new Uint8Array(this.result)

let pdf = await pdfjsLib.getDocument(typedarray).promise

let totalPages = pdf.numPages

let studyText = document.getElementById("studyPlan").innerText

let pages

if(studyText.includes("30")){
pages = Math.ceil(totalPages * 0.5)
}
else if(studyText.includes("10")){
pages = Math.ceil(totalPages * 0.2)
}
else{
pages = Math.ceil(totalPages * 0.3)
}

document.getElementById("pdfResult").innerText =
"You can read first " + pages + " pages in this session."

}

reader.readAsArrayBuffer(file)

})