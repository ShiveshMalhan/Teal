const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
$('#enter').addEventListener('click',()=>{
  $('#intro').classList.add('hide');document.body.classList.remove('locked');
  setTimeout(()=>$('#intro').remove(),1200);
});
const adventures=[
 'First adventure: a slow breakfast where we forget to check the time. ☕',
 'First adventure: a little walk, holding hands, with nowhere we need to be. ♡',
 'First adventure: find a pretty spot and watch the sky change colours. ✧',
 'First adventure: dessert date. You choose the sweet thing, I choose you. 🍰',
 'First adventure: take a hundred silly photos and keep the one where we are laughing. 📷',
 'First adventure: do absolutely nothing together and somehow have the best day. ♡'
];
$('#somedayPick').addEventListener('click',()=>{
 const pick=adventures[Math.floor(Math.random()*adventures.length)];
 $('#somedayResult').textContent=pick;
});
const reasons=[
 ['Your smile','It makes even an ordinary day feel golden.'],
 ['Your laugh','I wish I could save the sound and replay it whenever I miss you.'],
 ['Your eyes','They have a way of making me forget what I was saying.'],
 ['Your kindness','The way you care says so much about your heart.'],
 ['Your little moods','Every version of you is still my favourite.'],
 ['Your voice','A few seconds of hearing you can change my whole day.'],
 ['Your honesty','I love that you let me know the real you.'],
 ['Your presence','Somehow, everything feels calmer when you are around.'],
 ['Your confidence','I hope you always know how wonderful you are.'],
 ['Your silly side','Never stop being adorably, unapologetically you.'],
 ['Your heart','It is one of the loveliest things about you.'],
 ['Simply you','Even without a reason, I would still choose you.']
];
const grid=$('#reasonGrid');
reasons.forEach(([title,detail],i)=>{
 const b=document.createElement('button');b.className='reason';b.innerHTML=`<span>♡ 0${i+1}</span><b>${title}</b>`;
 b.addEventListener('click',()=>showModal(detail));grid.appendChild(b);
});
function showModal(message){$('#modalText').textContent=message;$('#modal').classList.add('show');$('#modal').setAttribute('aria-hidden','false')}
function closeModal(){$('#modal').classList.remove('show');$('#modal').setAttribute('aria-hidden','true')}
$('#modalClose').addEventListener('click',closeModal);$('#modalOkay').addEventListener('click',closeModal);
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
const notes={
 sad:'Hey, jaanu. Take a breath. You do not have to solve everything today. You are allowed to rest, to feel, and to take things one little step at a time. I believe in you, always. ♡',
 miss:'If I could, I would skip every mile between us and give you the biggest hug. Until then, imagine me holding your hand and reminding you that you are loved. ♡',
 sleep:'Put your worries down for tonight, pretty girl. Relax your shoulders, close those lovely eyes, and let tomorrow wait. I hope your dreams are soft. ☾',
 doubt:'Please do not measure your worth by one difficult day. You are thoughtful, beautiful, capable, and so much more than your doubts will ever tell you. I wish you could see yourself through my eyes. ♡'
};
$$('[data-note]').forEach(b=>b.addEventListener('click',()=>{
 $('#noteReveal').textContent=notes[b.dataset.note];
 $('#noteReveal').scrollIntoView({behavior:'smooth',block:'center'});
}));
const wishes=[
 'May your heart always find reasons to feel light.',
 'I hope you see yourself with the same warmth I see you.',
 'May every little dream you carry find its way to you.',
 'May you always be surrounded by people who make you feel cherished.',
 'I hope life gives you a million reasons to smile.',
 'May your kind heart receive all the kindness it gives away.'
];
const sky=$('#nightSky');
wishes.forEach((w,i)=>{
 const star=document.createElement('button');star.className='star';star.textContent='✦';
 star.style.left=[9,25,43,61,78,91][i]+'%';star.style.top=[42,145,72,166,35,112][i]+'px';
 star.style.animationDelay=(i*.27)+'s';star.setAttribute('aria-label','Reveal a wish');
 star.addEventListener('click',()=>$('#wishResult').textContent=w);sky.appendChild(star);
});
$('#dateYes').addEventListener('click',()=>{
 $('#dateReply').textContent='It is a date! You pick the day, Jaanu. I will bring the smiles. ♡';
 $('#dateYes').textContent='Date accepted ♡';
});
$('#secretButton').addEventListener('click',()=>{
 const secret=$('#secretMessage');secret.hidden=!secret.hidden;
 $('#secretButton').textContent=secret.hidden?'Psst… there’s one last thing ♡':'Keep this little note close ♡';
 if(!secret.hidden)secret.scrollIntoView({behavior:'smooth',block:'center'});
});

const compliments=[
 "You are someone's favourite notification, favourite thought, and favourite hello. ♡",
 'If I could pause one moment, it would be the one where you smile without even noticing. ✧',
 'You make the ordinary feel like a memory I want to keep forever.',
 'I hope you know how effortlessly lovely you are, especially when you are just being yourself.',
 'A gentle reminder: you are beautiful, you are enough, and you are very, very loved. ♡',
 'If today has been a lot, remember you still make the world a softer place just by being in it.'
];
$('#boostButton').addEventListener('click',()=>{
 const current=$('#boostMessage').textContent;
 const choices=compliments.filter(x=>x!==current);
 $('#boostMessage').textContent=choices[Math.floor(Math.random()*choices.length)];
});
const moodNotes={
 happy:'Keep that smile, pretty girl. I hope today gives you a hundred little reasons to laugh, and I hope I get to hear about every one. ☀️',
 tired:'You do not have to do it all today. Rest those lovely eyes, take a breath, and be gentle with yourself. I am cheering for you. ♡',
 missing:'Consider this your long-distance hug: arms wrapped around you, a forehead kiss, and a reminder that you are missed more than you know. 💌',
 proud:'Look at how far you have come. Even the little steps count, and I hope you give yourself credit for every one. I am proud of you. 🌷'
};
$$('[data-mood]').forEach(b=>b.addEventListener('click',()=>{
 $$('[data-mood]').forEach(x=>x.classList.toggle('selected',x===b));
 $('#moodMessage').textContent=moodNotes[b.dataset.mood];
}));

if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
 const targets=$$('main section, .section-heading, .letter-paper, .reason, .photo, .note-card, .ticket');
 targets.forEach(el=>el.classList.add('reveal'));
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}
 }),{threshold:.12});
 targets.forEach(el=>observer.observe(el));
}
