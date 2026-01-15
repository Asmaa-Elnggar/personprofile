
const navLinks = document.querySelectorAll('.nav-links a')
const sections = document.querySelectorAll ('section')
const themeToggle = document.getElementById ('theme-toggle-button')

window.addEventListener('scroll',function(){
	addActiveClass()
})

addActiveClass()

function addActiveClass(){
	let currentSection;
	for(let i=0;i<sections.length;i++){
		if(scrollY >=sections[i].offsetTop - 90){
			currentSection = sections[i].getAttribute('id')
		}
	}
	for (let a=0;a<navLinks.length;a++){
		if(navLinks[a].getAttribute('href')== `#${currentSection}`){
			navLinks[a].classList.add('active')
		}
		else{
			navLinks[a].classList.remove('active')
		}
	}
}

if(localStorage.getItem('theme')){
	if(localStorage.getItem('theme')=='dark'){
		document.documentElement.classList.add('dark')
	}
	else{
		document.documentElement.classList.remove('dark')
	}
}

themeToggle.addEventListener('click',function(){
	document.documentElement.classList.toggle('dark')
	if(document.documentElement.classList.contains('dark')){
		localStorage.setItem('theme','dark')
	}
	else{
		localStorage.setItem('theme','light')
	}
})



document.getElementById('settings-toggle').addEventListener('click',function(){
	document.getElementById('settings-sidebar').classList.toggle('translate-x-full');
	document.getElementById('settings-toggle').classList.toggle('rightShift')
})

const fontButtons = document.querySelectorAll('.font-option')
console.log(fontButtons)
fontButtons.forEach(function(btn){
	btn.addEventListener('click',function(){
		let font = btn.dataset.font;
		console.log(font);
		document.body.classList.remove('font-alexandria','font-cairo','font-tajawal')
		document.body.classList.add(`font-${font}`)
		localStorage.setItem('savedFont',font)
		fontButtons.forEach(function(b){
			b.classList.remove('active')
		})
		btn.classList.add('active')
	})
})

let savedFont = localStorage.getItem('savedFont')


if(savedFont){
document.body.classList.remove('font-alexandria','font-cairo','font-tajawal')
document.body.classList.add(`font-${savedFont}`)
 fontButtons.forEach(function(b){
      b.classList.remove('active')
if(b.dataset.font == savedFont){
	b.classList.add('active')
    }
            })
}


const colorButtons = document.querySelectorAll('#theme-ccolor-grid button')
colorButtons.forEach(function(btn){
	btn.addEventListener('click',function(){
		let primary = btn.dataset.primary;
		let secondary = btn.dataset.secondary;
		let accent = btn.dataset.accent;
		console.log(primary,secondary,accent)
		document.documentElement.style.setProperty('--color-primary',primary)
		document.documentElement.style.setProperty('--color-secondary',secondary)
		document.documentElement.style.setProperty('--color-accent',accent)
		localStorage.setItem('primary',primary)
		localStorage.setItem('secondary',secondary)
		localStorage.setItem('accent',accent)
		colorButtons.forEach(function(b){
			b.classList.remove('active-color');
		})
		btn.classList.add('active-color');
	})
})


const primarySaved = localStorage.getItem('primary')
const secondarySaved = localStorage.getItem('secondary')
const accentSaved = localStorage.getItem('accent')

if(primarySaved&&secondarySaved&&accentSaved){
	document.documentElement.style.setProperty('--color-primary',primarySaved)
	document.documentElement.style.setProperty('--color-secondary',secondarySaved)
	document.documentElement.style.setProperty('--color-accent',accentSaved)
	localStorage.setItem
	colorButtons.forEach(function(b){
		if(b.dataset.primary==primarySaved&&b.dataset.secondary==secondarySaved&&b.dataset.accent==accentSaved){
			b.classList.add('active-color');
		}
		else{
			b.classList.remove('active-color');
		}

	})
}


document.getElementById('scroll-to-top').addEventListener('click',function(){
	window.scrollTo({
		top:0,
		behavior:"smooth"
	})

})

window.addEventListener('scroll',function(){
	ShowUpBtn()
})

ShowUpBtn()

function ShowUpBtn(){
	if (window.scrollY>200){
		document.getElementById('scroll-to-top').style.display="block"
	}
	else{
		document.getElementById('scroll-to-top').style.display="none"
	}
}


const filters = document.querySelectorAll('.portfolio-filter')
const items = document.querySelectorAll('.portfolio-item')

filters.forEach(function(btn){
	btn.addEventListener('click',function(){
		let filter = btn.dataset.filter;
		items.forEach(function(item){
			let category = item.dataset.category;
			item.style.display = 'none'
			if(filter == 'all' || category == filter){
				item.style.display = 'block'
			}
		})
		filters.forEach(function(a){
			a.classList.remove('active')
		})
		btn.classList.add('active')
	})
})

const cards = document.querySelectorAll('.testimonial-card')
const nextBtn = document.querySelector ('#next-testimonial')
const prevBtn = document.querySelector('#prev-testimonial')
const indicators = document.querySelectorAll('.carousel-indicator')

let cuurentIndex =0;
let visibleCard = getVisibleCard();
let maxIndex = cards.length - visibleCard

function slidCards(){
	cards[cuurentIndex].scrollIntoView({behavior:'smooth',inline:'start'})
}
nextBtn.addEventListener('click',function(){
		if(cuurentIndex<maxIndex){
			cuurentIndex++;
		}
		else{
			cuurentIndex=0
		}
	slidCards()
})
prevBtn.addEventListener('click',function(){
	if(cuurentIndex>0){
			cuurentIndex--;
	}
	else{
		cuurentIndex=maxIndex
	}
	slidCards()
})

function getVisibleCard(){
	if(window.innerWidth>=1024) return 3;
	if(window.innerWidth>=640) return 2;
	return 1
}

indicators.forEach(function(btn){
	btn.addEventListener('click',function(){
		cuurentIndex = btn.dataset.index;
		slidCards()
		indicators.forEach(function(b){
			b.classList.remove('active')
		})
		btn.classList.add('active')
	})
})










