const ink='#242031', green='#83d94c', pink='#ff839e', red='#ff4353', white='#fffdf6', gold='#ffbd39'
const path=(d,f='none',w=4)=>'<path d="'+d+'" fill="'+f+'" stroke-width="'+w+'"/>'
const oval=(x,y,a,b,f,w=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" stroke-width="'+w+'"/>'
const mirror=s=>s+'<g transform="translate(240 0) scale(-1 1)">'+s+'</g>'
const eye=(x,y,r)=>oval(x,y,r,r*1.16,ink)+oval(x-r*.3,y-r*.5,r*.32,r*.35,white)
const frog=mirror(
path('M93 232L84 277Q54 261 47 283Q45 294 102 289L116 236Z',green,5)+
path('M89 169Q48 175 35 214L55 224L93 199','#303043',5)+
path('M37 209L54 215Q67 240 53 238L46 232Q47 249 37 246L33 238Q24 248 21 240L25 231Q11 232 17 223Z',green,4)+
path('M33 206L57 214L53 225L28 217Z',white))+
path('M76 155Q55 203 60 259L120 245L180 259Q185 196 164 155Z','#303043',5)+
path('M78 154L120 244L162 154',white)+mirror(path('M81 163L62 183L83 185L75 196L120 245L96 163','#515066',3))+
oval(120,192,3,3,ink)+oval(120,206,3,3,ink)+
path('M41 98C32 47 83 32 105 68Q120 65 135 68C157 32 208 47 199 98C246 161 -6 169 41 98Z',green,5)+
path('M37 123Q117 164 203 123C183 165 57 165 37 123','#cefa84',0)+
mirror(oval(76,84,26,28,white,4)+eye(82,86,13)+oval(60,119,13,7,'#ff967a')+oval(111,108,2,3,ink))+
path('M86 119Q120 131 154 119Q122 163 86 119Z','#682936',4)+path('M103 131Q119 124 136 131Q120 144 103 131','#ff7779',0)+
mirror(path('M118 159Q78 132 85 171Q85 189 120 168Z',red,4))+oval(120,163,10,10,'#fa303b',4)+
'<g transform="rotate(-9 120 57)">'+path('M87 54L83 12Q118 4 157 12L153 54Z','#313044',5)+path('M86 35Q117 40 154 35L153 52H87Z',red,3)+path('M71 50Q116 55 169 50Q183 66 120 66Q58 66 71 50Z','#35354a',4)+path('M96 18V28','#595b72',0)+'</g>'
const flamingo=path('M109 175L105 281Q83 281 82 290H116L123 175Z M150 176L190 237L141 248L132 268L126 240L173 231L135 184Z','#ff9768',5)+
path('M92 192C26 150 139 106 106 77L61 76C31 26 104 2 128 39L126 15Q143 22 138 40L153 29Q153 43 139 49C160 91 83 129 126 134C173 115 178 153 223 128Q202 217 92 192Z',pink,5)+
path('M72 57Q24 52 23 106Q38 85 71 81Q88 72 72 57Z','#ffcf91',5)+path('M29 77Q43 76 47 88L23 106Z',ink,3)+
path('M60 43Q69 40 82 45Q101 39 124 44Q120 80 97 68L83 54L76 60Q56 66 60 43Z',ink)+
path('M94 58L104 47M104 59L114 48M65 52L70 46','#fff',0).replace('fill="#fff"','stroke="#fff"') .replace('width="0','width="3')+
oval(102,80,11,5,'#ff567f')+path('M78 123L88 146M111 119L120 151')+
path('M99 167Q140 179 187 145L195 180Q162 216 109 194Z','#11c8b9')+
path('M105 150Q78 117 68 155Q66 173 103 160Q139 179 143 156Q136 115 105 150Z','#11c8b9')+
[[81,149],[89,158],[120,147],[132,157],[115,159],[122,180],[136,191],[151,179],[167,187],[176,170]].map(([x,y])=>oval(x,y,3,3,white)).join('')+
path('M141 133Q165 121 189 145L209 144Q198 175 182 166Q176 180 164 171Q148 180 141 154',pink)+path('M161 153L174 158M176 149L187 154','none',3)+
Array.from({length:5},(_,i)=>'<g transform="rotate('+i*72+' 129 41)">'+oval(129,30,7,10,'#fff8da',2)+'</g>').join('')+oval(129,41,6,6,gold,2)
function animal(c,ears,hat,face=''){
return mirror(path('M82 224Q47 284 78 285H108L117 227',c,5)+path('M76 164Q14 209 45 224L87 195',c,5))+
oval(120,202,63,59,c,5)+oval(120,211,40,40,'#fff2d6')+mirror(ears)+oval(120,118,93,72,c,5)+face+mirror(eye(82,117,10)+oval(69,139,12,6,'#ff9986'))+
path('M111 134Q120 128 129 134L120 142Z',ink)+path('M101 146Q110 155 120 143Q130 155 139 146')+hat}
const cat=animal('#ffb44b',path('M34 108L27 26Q52 25 94 69','#ffb44b',5),path('M44 81Q111 12 198 77L187 42Q166 5 127 17Q44 1 44 81Z','#374054',5)+path('M108 42L132 55M132 42L108 55','none',6).replace('path','path stroke="white"')+path('M44 81L178 154M43 87L178 155','none',5)+oval(85,114,29,27,ink))
const bear=animal('#b98057',oval(47,66,33,33,'#b98057',5)+oval(47,66,19,19,'#efab82'),path('M41 78Q26 5 74 31Q118 68 165 31Q211 6 198 78Q120 108 41 78Z','#ac6337',5)+path('M64 62L78 17Q98 4 118 23Q145 3 162 19L177 61Q123 80 64 62Z','#dd9250',5)+path('M63 59Q121 78 177 59L174 46Q122 63 66 46Z','#743d29'),oval(120,144,32,25,'#ffe3b5'))
const bunny=animal('#ffefeb',oval(81,53,26,49,'#ffefeb',5)+oval(81,48,12,30,pink),path('M66 89L52 33L94 58L120 18L146 58L188 33L174 89Z',gold,5)+oval(120,65,10,13,red,3))
const penguin=animal('#404661','',path('M46 81Q54 33 89 35Q127 0 175 46L193 81Q129 64 46 81Z','#f85543',5)+oval(116,21,16,16,white,4)+path('M41 88Q120 65 199 88V68Q120 44 41 68Z',red,5)+path('M105 137L120 151L135 137L120 131Z',gold),mirror(oval(88,129,46,48,white)))
const cast={'Tux Frog':frog,'Beach Flamingo':flamingo,'Pirate Cat':cat,'Cowboy Bear':bear,'Royal Bunny':bunny,'Snow Penguin':penguin}
const props={'Beach Ball':oval(120,150,96,96,white,6)+path('M53 81Q163 34 188 218Q60 263 53 81',red)+oval(120,150,20,20,gold,4),Star:path('M120 36L152 108L230 117L173 171L188 252L120 212L52 252L67 171L10 117L88 108Z',gold,6)+mirror(eye(98,150,8))+path('M108 167Q120 181 132 167'),Heart:path('M120 249Q-59 120 46 62Q87 43 120 88Q161 38 204 69Q288 128 120 249Z',red,6)}
