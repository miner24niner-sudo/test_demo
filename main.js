const button = document.querySelector("button")
if (button !== null) {
button.addEventListener("click", (event) => {
	if (window.sessionStorage.getItem('play-music') === "false") { 
		window.sessionStorage.setItem('play-music', true)
		//currently bugged, don't rely on only main.js to set 'current-audio' or 'toast-data' until the bug is fixed
		window.sessionStorage.setItem('current-audio', "./snd/flowerman.ogg") 
		window.sessionStorage.setItem('toast-data', "Flower Man - Toby Fox")
		currentAudio.currentTime = 0 //comment out if not wanted
	}
	else if (window.sessionStorage.getItem('play-music') === "true") {
		window.sessionStorage.setItem('play-music', false)
	}
	else {
		console.log("But nobody came.")
	}
})
}