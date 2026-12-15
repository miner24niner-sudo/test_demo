//Limewire Music Player: Playing your audio since..... 2026????
//IMPORTANT: Don't use LiveServerPlus for this since currentTime doesn't work well.... use a local server! (For Sublime Text it's Ctrl+B) 
//(I'm going to need to find a new server to run this on....)

//TO USE:
////run accompanying limewire.css file for toasts to actually work (it literally only adds two things....)
////Set sessionStorage variables in a separate JavaScript document (once I figure out how to actually fix the bug: github.com/miner24niner-sudo/test_demo/issues/2): 
//////current-audio: Set to the filepath of the song you want to play
//////play-music (boolean): Set to true when playing music, set to false when not
//////toast-data: Set to the toast you want to show up when playing music
//////music-state and current-toast: Ignore, limewire.js will deal with this automatically. If not, there's a serious problem.

//NOTE: sessionStorage variables are very particular about when they can be set. No idea what those specifications are. github.com/miner24niner-sudo/test_demo/issues/2)

////////////////////////////////////////////////////////////////////////////////////////////////////////////

////MUSIC PLAYBACK LOGIC

let musicPlayed = false
refreshPage = false

console.log(navigator.userActivation.hasBeenActive)
console.log("page loaded")

if (window.sessionStorage.getItem('play-music') === null) {
	window.sessionStorage.setItem('play-music', false)
}

const audioFilePath = window.sessionStorage.getItem('current-audio')
const currentAudio = new Audio(audioFilePath)

//Play music if play-music === true, from the place the music was left off on (default = 0)
document.addEventListener("click", (event) => {
	if (sessionStorage.getItem('play-music') === "true" && musicPlayed === false) {
		let songTime = window.sessionStorage.getItem('music-state')
		console.log(window.sessionStorage.getItem('current-audio'))

		currentAudio.currentTime = songTime
		currentAudio.play()
		currentAudio.loop = true
		musicPlayed = true
	}
	if (sessionStorage.getItem('play-music') === "false") {
		currentAudio.pause()
		musicPlayed = false
	}
});

if (sessionStorage.getItem('play-music') === "true") {
	let songTime = window.sessionStorage.getItem('music-state')
	console.log(window.sessionStorage.getItem('current-audio'))

	currentAudio.currentTime = songTime
	currentAudio.play()
	currentAudio.loop = true
	musicPlayed = true
}

//Save the time of the song when window is about to be unloaded so it can be accessed and used
window.addEventListener('beforeunload', (event) => {
	console.log(currentAudio.currentTime)
	currentAudio.pause()
	const audioState = currentAudio.currentTime 
	window.sessionStorage.setItem('music-state', String(audioState))
});

////MUSIC TOAST LOGIC

window.sessionStorage.setItem('current-toast', "Interact with the document first!")

window.addEventListener("click", showMusicToast)

if (navigator.userActivation.hasBeenActive === false && window.sessionStorage.getItem('play-music') === "true") {
	showMusicToast() //kinda redundant but it works lol
}

function showMusicToast() {

//If document is actually interacted with...
	if (navigator.userActivation.hasBeenActive === true && window.sessionStorage.getItem('play-music') === "true" && window.sessionStorage.getItem('music-state') <= 0.05) { //and the winner for "The Longest Line Award" goes to....
	
	//Also on another topic if the musicToast doesn't load check the music-state being less than 0.05. I tried and added some leeway so it would load properly, but some computers may be too slow. 
	//If the music toast loads at the wrong time, check the same line....
	//Basically, a lot of stuff related to the music toast hinges on this line working properly. Is this a good idea? Who knows?
	
	window.removeEventListener("click", showMusicToast)
	window.sessionStorage.setItem('current-toast', window.sessionStorage.getItem('toast-data'))
	console.log(window.sessionStorage.getItem('current-toast'))

	const removalImg = document.querySelector(".toast")
	const removalText = document.querySelector(".toast-text")

	if (removalText !== null) {
			removalImg.classList.add("remove-toast")
			removalText.classList.add("remove-toast-text")
	}

	const toastImg = document.body.appendChild(document.createElement("img"))
	toastImg.src = "./assets/toast.png"
	toastImg.classList.add("toast")

	const toastText = document.body.appendChild(document.createElement("p"))
	toastText.classList.add("toast-text")
	toastText.textContent = window.sessionStorage.getItem('current-toast')

	toastImg.addEventListener("animationend", removeToastImg)
	function removeToastImg() {
		toastImg.remove();
	}

	toastText.addEventListener("animationend", removeToastText)
	function removeToastText() {
		toastText.remove();
	}

}

//If document has not been interacted with
if (navigator.userActivation.hasBeenActive === false && window.sessionStorage.getItem('play-music') === "true") {
	if (navigator.userAgent.indexOf("Chrome") != -1) {
		console.log(window.sessionStorage.getItem('current-toast'))
		document.addEventListener("click", redoMusicToast)

		const toastImg = document.body.appendChild(document.createElement("img"))
		toastImg.src = "./assets/exclam.png"
		toastImg.classList.add("toast")

		const toastText = document.body.appendChild(document.createElement("p"))
		toastText.classList.add("toast-text")
		toastText.textContent = window.sessionStorage.getItem('current-toast')

		toastImg.addEventListener("animationend", removeToastImg)
		function removeToastImg() {
			toastImg.remove();
		}

		toastText.addEventListener("animationend", removeToastText)
		function removeToastText() {
			toastText.remove();
	}
}

}
}

function redoMusicToast() {
		const audioState = currentAudio.currentTime
		window.sessionStorage.setItem('music-state', audioState) //...maybe change this later?
		window.sessionStorage.setItem('play-music', true)
		let songTime = window.sessionStorage.getItem('music-state')
	
		currentAudio.currentTime = songTime
		currentAudio.play()
		currentAudio.loop = true
		musicPlayed = true
		document.removeEventListener("click", redoMusicToast)
}