// 분해도 판 위에 그리는 그림입니다. 크기는 가로세로 200입니다.
const K='#14304a';
const r=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const W='#fff',ln=(d,c=K,w=5,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${e}/>`;
const motifs={
 blocks:r(24,24,110,30,W)+r(44,64,130,30,K)+r(44,104,90,30,W)+r(24,144,70,30,K),
 flow:[[28,28],[118,28],[118,118],[28,118]].map((p,i)=>r(p[0],p[1],54,54,i%2?K:W)).join('')+ln('M82 55H118M145 82V118M118 145H82',W,7),
 board:r(14,14,172,172,'#e6edf5')+r(70,70,60,60,K)+[30,50,70,90,110,130,150].map(i=>r(i,20,9,14,K)+r(i,166,9,14,K)).join('')+ln('M130 90H165V50M70 110H35V150',K,4)+r(18,82,30,36,'#a9bbbd'),
 stop:`<circle cx="100" cy="100" r="66" fill="#fff"/>`+r(70,70,60,60,'#cc4a33'),
 text:r(22,62,156,76,W)+ln('M38 88H150M38 112H112',K,8),
 rows:[0,1,2,3].map(i=>r(24,26+i*39,28,28,i==1?K:W)+r(62,32+i*39,i%2?84:112,15,i==1?K:W)).join(''),
 route:ln('M40 160L70 80L130 120L160 40',W,9)+[[40,160],[70,80],[130,120],[160,40]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="15" fill="${K}" stroke="#fff" stroke-width="5"/>`).join(''),
 map:r(12,12,80,70,'#cfe3d2')+r(108,98,80,90,'#cfe0ea')+ln('M0 90H200M100 0V200M100 90L200 30',"#a9bbbd",9)+ln('M36 160L70 90H100V40H160','#2f6fb4',9)+`<circle cx="36" cy="160" r="13" fill="${'#cc4a33'}"/><circle cx="160" cy="40" r="13" fill="${'#cc4a33'}"/>`,
 bars:r(24,34,140,24,W)+r(24,74,96,24,W)+r(24,114,120,24,W)+ln('M132 20V180',K,7),
 cards:r(20,20,74,100,'#d3dede')+r(106,20,74,100,'#efb92e')+r(20,136,160,14,K)+r(20,160,110,14,'#a9bbbd'),
 icons:[0,1,2].map(y=>[0,1,2].map(x=>`<path d="M${22+x*56} ${32+y*56}h16l6 7h22v29h-44z" fill="${(x+y)%2?W:K}"/>`).join('')).join(''),
 widget:r(20,20,100,60,'#d3dede')+`<circle cx="152" cy="50" r="27" fill="none" stroke="${'#2f6fb4'}" stroke-width="10"/>`+[0,1,2].map(y=>[0,1,2,3,4].map(x=>r(20+x*33,98+y*29,24,20,x==2&&y==1?'#efb92e':'#d3dede')).join('')).join(''),
 undo:ln('M52 120A52 52 0 1 0 66 62',W,15)+`<path d="M38 72L88 34L84 92Z" fill="#fff"/>`,
 browser:r(14,14,172,28,K)+r(24,22,46,20,'#f6f9f8')+r(44,78,112,22,'#fff',`stroke="${K}" stroke-width="4"`)+[0,1,2,3].map(i=>`<circle cx="${52+i*32}" cy="136" r="11" fill="${i%2?'#efb92e':'#2f6fb4'}"/>`).join(''),
 theme:r(14,14,86,172,'#f3e6bd')+r(100,14,86,172,'#5a5a94')+`<circle cx="57" cy="70" r="22" fill="${'#efb92e'}"/><circle cx="143" cy="70" r="22" fill="#e9e6ff"/>`,
 near:`<circle cx="100" cy="100" r="68" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="12 9"/>`+ln('M100 100L146 66',W,6)+`<circle cx="100" cy="100" r="13" fill="#fff"/><circle cx="146" cy="66" r="13" fill="${K}"/><circle cx="60" cy="122" r="9" fill="${K}"/><circle cx="96" cy="152" r="9" fill="${K}"/>`,
 align:r(34,34,96,96,'none',`stroke="#fff" stroke-width="8"`)+r(66,66,96,96,'none',`stroke="${K}" stroke-width="8"`)+ln('M114 88V140M88 114H140',W,5),
 three:r(20,44,48,112,W)+r(76,44,48,112,K)+r(132,44,48,112,W),
 chat:r(22,28,112,50,W)+r(66,96,112,50,K)+r(22,160,70,16,W),
 track:ln('M30 170C30 60 90 160 100 90S170 90 170 26',W,34)+ln('M30 170C30 60 90 160 100 90S170 90 170 26',K,4,'stroke-dasharray="12 12"'),
 sense:ln('M100 165L40 60M100 165L78 42M100 165L122 42M100 165L160 60',K,6)+r(82,140,36,44,W),
 wheel:`<circle cx="100" cy="100" r="62" fill="none" stroke="${K}" stroke-width="16"/>`+ln('M44 100H156M100 100V158',K,13),
 chatLight:r(22,28,112,50,'#d3dede')+r(66,96,112,50,'#2f6fb4')+r(22,160,70,16,'#d3dede')
};
