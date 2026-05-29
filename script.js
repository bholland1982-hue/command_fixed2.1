const commands=[
 {t:'Fear is information, not instruction.',c:'Respect what is real. Question what is imagined. Take the next small step with clarity.'},
 {t:'The pursuit is the reward.',c:'Flow is not reached through one breakthrough. It is earned through repeated small victories.'},
 {t:'Guard your attention. It becomes your future.',c:'What you repeatedly give energy to shapes your thoughts, choices, and identity.'},
 {t:'Earned. Never purchased.',c:'Tools can be bought. Discipline, wisdom, confidence, and self-respect must be built.'},
 {t:'Chosen. Not won.',c:'Calm, patience, and leadership are not trophies. They are choices repeated under pressure.'},
 {t:'Quiet the noise. See clearly. Choose intentionally.',c:'Not every thought is guidance. Not every fear belongs to you. Not every battle deserves entry.'}
];
const levels=['Awareness','Discipline','Perspective','Clarity','Fear','Leadership','Flow','Self-Mastery','Purpose','Legacy'];
const prompts=['What disturbed your peace today?','What fear is asking for authority right now?','Is this problem real, assumed, or borrowed?','What small victory can you earn today?','What would you choose if fear were silent?','Where can you respond with intention instead of emotion?','What deserves less energy tomorrow?'];
const state={commands:+localStorage.commands||0,reflections:+localStorage.reflections||0,victories:+localStorage.victories||0};
function save(){localStorage.commands=state.commands;localStorage.reflections=state.reflections;localStorage.victories=state.victories;renderStats()}
function renderStats(){document.getElementById('commands-count').textContent=state.commands;document.getElementById('reflections-count').textContent=state.reflections;document.getElementById('victories-count').textContent=state.victories}
document.querySelectorAll('.tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.tab,.panel').forEach(x=>x.classList.remove('active'));btn.classList.add('active');document.getElementById(btn.dataset.tab).classList.add('active')}));
document.getElementById('new-command').addEventListener('click',()=>{const item=commands[Math.floor(Math.random()*commands.length)];document.getElementById('daily-title').textContent=item.t;document.getElementById('daily-copy').textContent=item.c;state.commands++;save()});
document.getElementById('levels').innerHTML=levels.map((l,i)=>`<div class="level"><span>Level ${i+1}</span><h3>${l}</h3><p>${i<3?'Build the foundation.':i<7?'Go deeper into practice.':'Integrate the path into life.'}</p></div>`).join('');
document.getElementById('prompt-card').innerHTML=`<h3>${prompts[Math.floor(Math.random()*prompts.length)]}</h3><p>Do not force an answer. Observe what appears.</p>`;
document.getElementById('save-reflection').addEventListener('click',()=>{state.reflections++;save();alert('Reflection saved. Progress earned.')});
document.getElementById('add-victory').addEventListener('click',()=>{state.victories++;save()});
document.getElementById('start-breath').addEventListener('click',()=>{const box=document.getElementById('breath-box');box.classList.remove('hidden');let steps=['Breathe in.','Hold.','Release.','Return.'];let i=0;box.textContent=steps[i];const timer=setInterval(()=>{i++;if(i>=steps.length){clearInterval(timer);box.textContent='Reset complete. Choose the next small step.'}else{box.textContent=steps[i]}},4000)});
renderStats();
