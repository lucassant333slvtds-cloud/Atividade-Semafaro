// script simples do semáforo

const DURATION_GREEN = 10000; // 10s
const DURATION_YELLOW = 5000; // 5s

const redEl = document.getElementById('red');
const yellowEl = document.getElementById('yellow');
const greenEl = document.getElementById('green');
const statusEl = document.getElementById('status');

function clearAll(){
  [redEl,yellowEl,greenEl].forEach(e=>e.classList.remove('active'))
}

function setStatus(msg){
  if(statusEl) statusEl.textContent = msg
}

function activateLight(el, msg){
  clearAll()
  el.classList.add('active')
  setStatus(msg)
}

function startSequence(){
  activateLight(greenEl, 'Verde - passar')

  setTimeout(()=>{
    activateLight(yellowEl, 'Amarelo - cuidado')

    setTimeout(()=>{
      activateLight(redEl, 'Vermelho - pare')
      // fica vermelho
    }, DURATION_YELLOW)

  }, DURATION_GREEN)
}

document.addEventListener('DOMContentLoaded', ()=>{
  if(!redEl||!yellowEl||!greenEl) return
  clearAll()
  greenEl.classList.add('active')
  setStatus('Verde - passar')
  startSequence()
})
