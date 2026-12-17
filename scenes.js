const cloud='<path fill="#fffef1" d="M0 0Q1-19 31-19C26-56 78-69 95-36Q129-47 137-19Q173-21 175 0Z"/>'
const palm='<path fill="#ad6041" d="M-80 380Q40 150 0 0Q85 165 -15 385Z"/><path fill="#ed9859" d="M-27 300Q33 139 0 0Q62 120 -1 300Z"/>'+[-95,-58,-24,10,52,95,130].map((a,i)=>'<g transform="rotate('+a+')"><path d="M0 0Q42 -92 170 -18L132 -20L145 -6L96 -12L105 0Q54 -13 0 0" fill="'+(i%2?'#209879':'#117f71')+'"/><path d="M0 0Q54 -97 170 -18Q68 -56 0 0" fill="'+(i%2?'#75cd61':'#45b973')+'"/></g>').join('')+oval(5,15,17,18,'#8a4930')+oval(31,18,14,15,'#a45a38')
function beach(sunset){
const sky=sunset?'#ffb086':'#86e0f5',sea=sunset?'#889ad9':'#26c8d3'
return '<rect width="960" height="540" fill="'+sky+'"/>'+oval(716,109,65,65,'#ffdf74')+oval(716,109,54,54,'#fff2a4')+
'<g transform="translate(144 126) scale(.83)">'+cloud+'</g><g transform="translate(629 155) scale(1.2)">'+cloud+'</g><g transform="translate(391 60) scale(.5)">'+cloud+'</g>'+
'<path d="M407 133q11 -5 20 7q6 -15 19 -15M459 99q9 -4 16 5q6 -11 16 -11M796 211q8 -5 17 5q6 -10 15 -9" stroke="#387084" stroke-linecap="round" fill="none" stroke-width="4"/>'+
'<path fill="#69c7bc" d="M0 292Q125 214 183 266Q211 250 298 290L700 290Q795 243 825 258Q896 189 960 237V310H0Z"/><path fill="'+sea+'" d="M0 284H960V430H0Z"/><path fill="#69e6df" d="M0 331Q164 359 315 339T632 344T960 334V414H0Z"/><path fill="#fffdea" d="M0 357Q90 388 210 367T480 371T731 368T960 367V540H0Z"/><path fill="#ffdf9f" d="M0 367Q90 398 210 378T480 382T731 379T960 378V540H0Z"/>'+
Array.from({length:36},(_,i)=>oval(i*139%960,293+i*17%67,8+i%6*4,2,'#b0faf1')+oval(i*217%960,394+i*37%142,2+i%7,2,'#eebc72')).join('')+
'<g transform="translate(57 93) scale(1.08)">'+palm+'</g><g transform="translate(952 63) scale(-1.07 1.07)">'+palm+'</g>'+
[0,960].map(x=>'<g transform="translate('+x+' 541) scale('+(x?-1:1)+' 1)">'+[0,22,45,68,85].map((a,i)=>'<path transform="rotate('+a+')" fill="'+['#148779','#27ae7d','#64c860','#179b7c','#49b653'][i]+'" d="M0 0Q-56 -80 -13 -145Q36 -89 0 0"/>').join('')+'</g>').join('')+
'<path fill="#fa8659" d="M779 471l14 -10 -4 -15 18 9 21 -7 -6 14 15 10 -23 1 -8 13 -7 -14Z"/>'+oval(805,465,5,3,'#ffc089')
}
const scenes={Beach:beach(false),Sunset:beach(true),Meadow:'<rect width="960" height="540" fill="#b0e8ff"/><g transform="translate(124 120)">'+cloud+'</g>'+oval(774,104,62,62,'#ffda67')+oval(190,495,630,248,'#83cc77')+oval(749,567,759,265,'#b6e36c'),White:'<rect width="960" height="540" fill="white"/>'}
