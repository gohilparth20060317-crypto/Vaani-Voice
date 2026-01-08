let btn=document.querySelector('#btn')
let content=document.querySelector('#content')
let voice=document.querySelector('#voice')

function speak(text){
    let text_speak=new SpeechSynthesisUtterance(text)
    text_speak.rate=1
    text_speak.pitch=1
    text_speak.volume=1
    text_speak.lang='en-GB'
    window.speechSynthesis.speak(text_speak)
}

function wishMe(){
    let day=new Date()
    let hours=day.getHours()
    if(hours>=0 && hours<12){
        speak("Good Morning Sir!")
    }
    else if(hours>=12 && hours<16){
        speak("Good Afternoon Sir!")
    }
    else{
        speak("Good Evening Sir!")
    }
}
window.addEventListener('load',()=>{
    wishMe()
    speak("I am Vaani, Your Voice Assistance. How can I help you?")
})
let SpeechRecognition=window.SpeechRecognition || window.webkitSpeechRecognition
let recognition=new SpeechRecognition()
recognition.onresult=(event)=>{
    let currentIndex=event.resultIndex
    let transcript=event.results[currentIndex][0].transcript
    content.innerText=transcript
    takeCommand(transcript.toLowerCase())
}

btn.addEventListener('click',()=>{
    recognition.start()
    btn.style.display='none'
    voice.style.display='block'
})

function takeCommand(message){
    btn.style.display='flex'
    voice.style.display='none'
    if(message.includes("hello")||message.includes("hey")||message.includes("hi")){
        speak("Hello Sir! i am vaani,  How can I help you?")
    }
    else if(message.includes("who are you")){
        speak("I am Vaani, Your Voice Assistance, created by Parth Gohil")
    }else if(message.includes("open youtube")){ 
        window.open("https://www.youtube.com/" , "_blank")
        speak("opening you tube")
    }else if(message.includes("open google")){ 
        window.open("https://www.google.com/" , "_blank")
        speak("opening google")
    }else if(message.includes("open facebook")){ 
        window.open("https://www.facebook.com/" , "_blank")
        speak("opening facebook")
    }else if(message.includes("open instagram")){ 
        window.open("https://www.instagram.com/" , "_blank")
        speak("opening instagram")
    }else if(message.includes("open calculator")){
        window.open("calculator://" , "_blank")
        speak("opening calculator")
    }else if(message.includes("open whatsapp")){
        window.open("https://web.whatsapp.com/" , "_blank")
        speak("opening whatsapp")   
    }else if(message.includes("time")){
        let time=new Date().toLocaleTimeString(undefined , {hour:'numeric' , minute:'numeric'})  
        speak(`The time is ${time}`)
    }else if(message.includes("date")){
        let date=new Date().toLocaleTimeString(undefined , {day:'numeric' , month:'short' , year:'numeric'})  
        speak(`The date is ${date}`)
    }
    else{
        speak(`this is what i found on google for ${message}`)
        window.open(`https://www.google.com/search?q=${message}` , "_blank")
    }
}

