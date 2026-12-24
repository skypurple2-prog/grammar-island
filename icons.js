const glyph={
 map:'<path d="m2.5 5.3 6-2.3 7 2.5 6-2.5v15.6l-6 2.4-7-2.5-6 2.5zM8.5 3v15.5m7-13V21"/>',
 game:'<path d="M8 5h8q4 0 5 5l1 6c.5 3.6-2.9 5.2-5.1 2.2L15 16H9l-1.9 2.2C4.8 21.1 1.4 19.6 2 16l1-6q1-5 5-5Z"/><path d="M6 10.8h4m-2-2v4m7-1.2h.2M18 9.5h.2"/>',
 book:'<path d="M2 4.6Q7.2 3 12 6q4.8-3 10-1.4v14Q16.8 17 12 20 7.2 17 2 18.6zM12 6v14"/>',
 notes:'<rect x="5" y="3" width="15" height="18" rx="2.5"/><path d="M3 7h4m-4 5h4m-4 5h4m4-9h5m-5 4h3"/>',
 play:'<path fill="currentColor" stroke="none" d="M5.8 4.55c0-1.7 1.65-2.6 3.05-1.77l12 7.37c1.4.84 1.4 2.85 0 3.7l-12 7.37c-1.42.86-3.05-.1-3.05-1.77Z"/>',
 check:'<path stroke-width="3" d="m4 12 5.2 5.2L20 6.5"/>',
 x:'<path d="m6 6 12 12M6 18 18 6"/>',
 help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3.05 3.05 0 1 1 4.8 2.5c-1.2.8-1.8 1.2-1.8 2.5m0 3h.01"/>',
 hint:'<path d="M9 17c0-4-4-3.8-4-8a7 7 0 0 1 14 0c0 4.2-4 4-4 8zm1 4h4"/>',
 trophy:'<path d="M6 3h12v6a6 6 0 0 1-12 0zM6 5H2q0 6 5 6m11-6h4q0 6-5 6m-5 4v6m-4 0h8"/>',
 puzzle:'<path d="M3 9V5a2 2 0 0 1 2-2h4a3 3 0 1 0 6 0h4a2 2 0 0 1 2 2v4a3 3 0 1 0 0 6v4a2 2 0 0 1-2 2h-4a3 3 0 1 0-6 0H5a2 2 0 0 1-2-2v-4a3 3 0 1 0 0-6Z"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M4.5 16Q3 16 3 14V5q0-2 2-2h9q2 0 2 2"/>',
 eye:'<path d="M2 12Q12-4 22 12 12 28 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 cards:'<rect x="8" y="3" width="12" height="16" rx="2" transform="rotate(12 14 11)"/><path d="M6 6q-4 0-3.5 3L5 20q.3 2 3 1.5l5-1"/>',
 pencil:'<path d="m4 15 12-12q1-1 2 0l3 3q1 1 0 2L9 20l-6 1zM14 5l5 5M4 15l5 5"/>',
 flag:'<path d="M5 21V4q4-3 8-.5T21 3v11q-4 2-8 0t-8 0"/>',
 star:'<path d="m12 1.4 3.4 6.8 7.4 1.2-5.4 5.3 1.3 7.4-6.7-3.5-6.7 3.5 1.3-7.4-5.4-5.3 7.4-1.2z" fill="#ffcb3a" stroke="#e79b0e" stroke-width="1.5"/><path d="m11.8 5-1.9 4-3.8.7" stroke="#fff6b3" stroke-width="1.6"/>',
 compass:'<g stroke-width="1.3"><circle cx="12" cy="12" r="10.9" fill="#ffbd40" stroke="#c58128"/><circle cx="12" cy="12" r="8.65" fill="#fff9e8" stroke="#136766"/><path d="M12 4.4v1.4m0 12.4v1.4M4.4 12h1.4m12.4 0h1.4" stroke="#126761"/><path d="M9.6 9.7 18.2 5.6 14.4 14.3z" fill="#ff704b" stroke="#e85835"/><path d="m9.6 9.7 4.8 4.6-8.6 4.1z" fill="#1e9580" stroke="#106e65"/><circle cx="12" cy="12" r="1.5" fill="white" stroke="#194d50"/></g>',
 island:'<g stroke-width="1.2"><path fill="#f2b84d" stroke="#af782d" d="M2 19q8-7 16-2l4 3H2Z"/><path stroke="#704a33" stroke-width="1.65" d="M7.5 16 10 2.6"/><path stroke="#c54727" fill="#ff7742" d="M10.2 3q2-1.4 5.2.4c2 1.1 4 .9 6 .2l-1.2 6.2c-2.7 1.3-4.4 1-6.3-.1-1.6-.9-3.4-1.1-4.8-.2Z"/><path stroke="#319b62" fill="#5ec076" d="M8 18q-5-1-5-5 4 .4 5 5Zm5 0q0-4 5-5-1 4-5 5Z"/><path d="M1 21q3 1 5 0t5 0 6 0 6 0" stroke-width="1.8" stroke="#239dae"/></g>'
};
function icon(name,size=22){return '<svg class="icon" aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round">'+glyph[name]+'</svg>'}
function scene(i) {return '<span class="scene" aria-hidden="true"><img alt="" src="levels.png" style="left:'+(i%2?'-101%':'0')+';transform:translateY(-'+[18.1,17.2,48.9,49.7,83.4,84.9][i]+'%)"></span>'}
