const button = document.querySelector("button")
if (button !== null) {
window.sessionStorage.setItem('current-audio', "./snd/scourge.mp3") 
window.sessionStorage.setItem('toast-data', "Scourge of the Universe - DM DOKURO")
button.addEventListener("click", (event) => {
	if (window.sessionStorage.getItem('play-music') === "false") {  
		currentAudio.currentTime = 0 //comment out if not wanted
		console.log(currentAudio.currentTime)
		window.sessionStorage.setItem('play-music', true)
	}
	else if (window.sessionStorage.getItem('play-music') === "true") {
		window.sessionStorage.setItem('play-music', false)
	}
	else {
		console.log("But nobody came.")
	}
})
}