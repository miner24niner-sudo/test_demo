//Limewire Music Player: Playing your audio since..... 2026????
//IMPORTANT: Don't use LiveServerPlus for this since currentTime doesn't work well.... use a local server! (For Sublime Text it's Ctrl+B) 
//(I'm going to need to find a new server to run this on....)

//TO USE:
////Set sessionStorage variables in a separate JavaScript document:
//////current-audio: Set to the filepath of the song you want to play
//////play-music (boolean): Set to true when playing music, set to false when not
//////toast-data: Set to the toast you want to show up when playing music
//////music-state and current-toast: Ignore, limewire.js will deal with this automatically. If not, there's a serious problem.

////////////////////////////////////////////////////////////////////////////////////////////////////////////

////MUSIC TOAST LOGIC

// window.sessionStorage.setItem('current-toast', "Interact with the document first!")

// window.addEventListener("storage-set", showMusicToast)

// if (navigator.userActivation.hasBeenActive === false && window.sessionStorage.getItem('play-music') === "true") {
// 	showMusicToast() //kinda redundant but it works lol
// }

// function showMusicToast() {

// //If document is actually interacted with...
// 	if (navigator.userActivation.hasBeenActive === true && window.sessionStorage.getItem('play-music') === "true") {
// 	window.removeEventListener("storage-set", showMusicToast)
// 	window.sessionStorage.setItem('current-toast', window.sessionStorage.getItem('toast-data'))
// 	console.log(window.sessionStorage.getItem('current-toast'))
// }

// //If document has not been interacted with
// if (navigator.userActivation.hasBeenActive === false && window.sessionStorage.getItem('play-music') === "true") {
// 	console.log(window.sessionStorage.getItem('current-toast'))
// 	document.addEventListener("click", redoMusicToast) //maybe change this later, just used for testing currently unless I like it
// }
// }

// function redoMusicToast() {
// 		window.sessionStorage.setItem('music-state', 0) //...maybe change this later?
// 		window.sessionStorage.setItem('play-music', true)
// 		document.removeEventListener("click", redoMusicToast)
// }

window.sessionStorage.setItem('current-toast', "Flower Man - Toby Fox")
const toastImg = document.body.appendChild(document.createElement("img"))
toastImg.src = "./assets/toast.png"
toastImg.classList.add("toast")
console.log(toastImg.width)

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
