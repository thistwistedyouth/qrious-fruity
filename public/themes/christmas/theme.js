/* Qrious Fruity: the Christmas theme (relay 2, leg 1, brief 09; leg 2, brief 10, decorates it).
   Fetched when Christmas is chosen, or by itself from 1 December to 6 January (public/themes.js). Because it can
   open by itself, this file, theme.css and snow.js count as first load: under 35 KB together. (late.js and late.css
   are fetched only after a press: tools/late-load.txt.)
   THE SONGS between the two markers are MADE BY tools/library/build_theme.py from tools/library/christmas.py.
   Do not edit them by hand: change that file and run the builder, or the next build undoes it.
   Every word here that a visitor reads goes through both safety gates on every save (tools/gate/test.js). */
(function () {
'use strict';
if (!window.QF || !window.QF.themes) return;
window.QF.themes.add('christmas', {
	wait: 'Warming the mince pies',
	by: 'The Department',
	jackwait: 4200, // The Sixpence's show (late.js): the curtains wait this many thousandths of a second for it
	// how the reels are drawn (the bauble, the tree star and the pudding are in themes.js, for the THEME panel)
	symbols: {
		moon: '<path d="M5 21V9.5a7 7 0 0 1 14 0V21M3.4 21h17.2M10.6 21v-5.6h2.8V21M12 15.4v-1.2"/><path d="M12 9.3c1.3 1.5 1.6 2.3 1.6 3a1.6 1.6 0 0 1-3.2 0c0-.7.3-1.5 1.6-3z"/>',
		lovers: '<path d="M12 2.4v6.8M12 9.2c-1.2-.3-5.8.6-6.6 7.4 4.7-.2 6.5-3.3 6.6-7.4zM12 9.2c1.2-.3 5.8.6 6.6 7.4-4.7-.2-6.5-3.3-6.6-7.4z"/><circle cx="10.3" cy="19.3" r="1.8"/><circle cx="13.7" cy="19.3" r="1.8"/>',
		strength: '<path d="M8.5 8h7v8h-7zM11 8v8M13 8v8M8.5 9.6L6.6 12l1.9 2.4M6.6 12L2.5 7.6v8.8zM15.5 9.6l1.9 2.4-1.9 2.4M17.4 12l4.1-4.4v8.8z"/>',
		wild: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9.6 4.2L12 6.4l2.4-2.2M9.6 19.8l2.4-2.2 2.4 2.2M4 10.7l3.1-.5-1.2-2.9M20 13.3l-3.1.5 1.2 2.9M4 13.3l3.1.5-1.2 2.9M20 10.7l-3.1-.5 1.2-2.9"/>'
	},
	// the ticker's lines
	ticker: [
		'DEPARTMENT ADVISORY: GOODWILL HAS BEEN DETECTED IN SEVERAL HOUSEHOLDS. REMAIN CALM.',
		'NAUGHTY OR NICE: THE DEPARTMENT HAS REVIEWED YOUR FILE AND FOUND A PERSON.',
		'THE SPROUTS ARE A METAPHOR. NOBODY AGREES WHAT FOR.',
		'SOMEONE IS MISSING FROM MOST TABLES. THE DEPARTMENT HAS SET A PLACE.',
		'PEACE ON EARTH: DELAYED. PEACE IN THIS CHAIR: AVAILABLE NOW.',
		'YOU ARE PERMITTED TO GO AND STAND IN THE KITCHEN FOR A MINUTE.',
		'BATTERIES NOT INCLUDED. NEITHER WERE YOU, ONCE. YOU ARE NOW.',
		'THE DEPARTMENT HAS COUNTED THE FAIRY LIGHTS. ONE IS OUT. IT IS NOT YOUR FAULT.',
		'LAST POSTING DATE FOR SECOND CLASS FEELINGS HAS PASSED. FIRST CLASS STILL AVAILABLE.',
		'THE GOOD SCISSORS HAVE BEEN LOCATED. STAND DOWN.',
		'YOU DO NOT HAVE TO FINISH THE CHEESE BOARD. THIS IS NOT A TEST.',
		'ROBIN ON THE CABINET: AUTHORISED. HE IS HERE IN AN ADVISORY CAPACITY.',
		'THE END OF THE STICKY TAPE IS A STATE OF MIND.',
		'REPEATS ARE PERMITTED. THAT INCLUDES SONGS, FILMS AND SECOND HELPINGS.',
		'IF THE HOUSE IS LOUD, THE DEPARTMENT RECOMMENDS HEADPHONES AND ONE SONG.',
		'SNOW FORECAST FOR THIS CABINET: CONTINUOUS. PULL THE LEVER TO CLEAR IT.',
		'GIFT RECEIPTS ARE NOT REQUIRED HERE. NOTHING WAS SOLD.',
		'THE DEPARTMENT REMINDS YOU THAT TURNING UP COUNTS AS A PRESENT.',
		'ONE PAPER HAT PER PERSON. WEARING IT IS OPTIONAL. DIGNITY IS NOT AT RISK.',
		'IT IS FINE IF THIS YEAR IS A SMALL ONE. SMALL ONES STILL COUNT.',
		'THE SIXPENCE IS IN THE PUDDING. THE DEPARTMENT WILL NOT SAY WHICH SLICE.',
		'CRACKER JOKES ARE REVIEWED ANNUALLY. NONE HAVE IMPROVED. ALL ARE APPROVED.',
		'SOME ASSEMBLY REQUIRED. THIS ALSO APPLIES TO FAMILIES.',
		'THE MACHINE IS OPEN ON THE 25TH. NO BOOKING. NO DRESS CODE.',
		'WRAPPING STANDARDS HAVE BEEN RELAXED. A BAG WITH A BOW IS A GIFT.',
		'THE YEAR IS NEARLY FILED. YOU MAY PUT YOUR PEN DOWN.',
		'CAROLS ARE BEING SUNG SOMEWHERE, SLIGHTLY TOO HIGH. THE DEPARTMENT SALUTES THE ATTEMPT.',
		'LEFTOVERS ARE NOT A FAILURE OF PLANNING. THEY ARE TOMORROW, SORTED.'
	],
	// the odds board: the first and third tiles when nothing else is on them (the middle one stays Today's Draw)
	tiles: [['CHANCE OF SNOW', 'CERTAIN'], ['NAUGHTY OR NICE', 'BOTH'], ['PEACE ON EARTH', 'PENDING']],
	// the shared card messages, three a card; a song's own message wins (made by the builder, with the songs)
	/* MESSAGES:START */
	messages: {
		sun: [
			"The Department has reviewed the evidence and finds you permitted to enjoy this. No further forms are required.",
			"Official finding: daft joy counts. Sing the wrong words loudly. The Department will not correct you.",
			"Filed under glad tidings. You do not have to earn a good moment. Here is one, signed for."
		],
		star: [
			"The honest version of Christmas is allowed here. Whatever yours looks like this year, it is on file as real.",
			"Nobody's Christmas matches the advert. The Department has checked. Yours is the correct size.",
			"A true thing, wrapped badly: you got through another year. The Department noticed."
		],
		moon: [
			"Someone is missing from most tables. The Department has set a place. Sit beside it as long as you like.",
			"Missing someone is love with nowhere to go tonight. The Department has left a light on for it.",
			"You do not have to be merry. You only have to be here. The Department is glad that you are."
		],
		lovers: [
			"The Department notes that someone, somewhere, is glad you exist. The paperwork on this is extensive.",
			"Mistletoe is optional. Being kind to the person next to you is standard issue.",
			"Love at Christmas is mostly turning up. The Department has you down as present."
		],
		strength: [
			"It takes two to pull a cracker. The Department is holding the other end. Pull when ready.",
			"You have carried a lot to get to this week. Put one thing down. The Department will mind it.",
			"Keep going at your own pace. Even the reindeer stop for a carrot."
		]
	},
	/* MESSAGES:END */
	/* SONGS:START */
	songs: [
		{ id: "yXQViqx6GMY", title: "All I Want for Christmas Is You", artist: "Mariah Carey", genre: "sun", bpm: 150, jackpot: true },
		{ id: "PTslBTBl1X8", title: "Merry Xmas Everybody", artist: "Slade", genre: "sun", bpm: 130, jackpot: true },
		{ id: "IJPc7esgvsA", title: "I Wish It Could Be Christmas Everyday", artist: "Wizzard", genre: "sun", bpm: 140, jackpot: true },
		{ id: "N-PyWfVkjZc", title: "Merry Christmas Everyone", artist: "Shakin' Stevens", genre: "sun", bpm: 102, jackpot: true },
		{ id: "IbRtGMm96F8", title: "Step Into Christmas", artist: "Elton John", genre: "sun", bpm: 144, jackpot: true },
		{ id: "TFsZy9t-qDc", title: "Rockin' Around the Christmas Tree", artist: "Brenda Lee", genre: "sun", bpm: 140, jackpot: true },
		{ id: "N8NcQzMQN_U", title: "Feliz Navidad", artist: "José Feliciano", genre: "sun", bpm: 150 },
		{ id: "OR07r0ZMFb8", title: "Christmas in Hollis", artist: "Run-DMC", genre: "sun", bpm: 96 },
		{ id: "lrVg1toMzuo", title: "Christmas Time (Don't Let the Bells End)", artist: "The Darkness", genre: "sun", bpm: 134 },
		{ id: "YiadNVhaGwk", title: "Run Rudolph Run", artist: "Chuck Berry", genre: "sun", bpm: 152 },
		{ id: "fCNvZqpa-7Q", title: "White Wine in the Sun", artist: "Tim Minchin", genre: "star", bpm: 76 },
		{ id: "yfY4b1NszpY", title: "I Believe in Father Christmas", artist: "Greg Lake", genre: "star", bpm: 108 },
		{ id: "uSjq7x67kzM", title: "Driving Home for Christmas", artist: "Chris Rea", genre: "star", bpm: 90 },
		{ id: "z1rYmzQ8C9Q", title: "Christmas Lights", artist: "Coldplay", genre: "star", bpm: 78 },
		{ id: "JDhhCArk1H8", title: "Just Like Christmas", artist: "Low", genre: "star", bpm: 126 },
		{ id: "29v-7IFq_Zs", title: "Christmas in the Room", artist: "Sufjan Stevens", genre: "star", bpm: 100 },
		{ id: "lCpXMy5GalI", title: "Peace on Earth / Little Drummer Boy", artist: "Bing Crosby and David Bowie", genre: "star", bpm: 84 },
		{ id: "OLHxxBTl71I", title: "River", artist: "Joni Mitchell", genre: "moon", bpm: 98, dark: true },
		{ id: "B6WnnZRSKYs", title: "Blue Christmas", artist: "Elvis Presley", genre: "moon", bpm: 94, dark: true },
		{ id: "NJ6kJ7GWtv0", title: "Lonely This Christmas", artist: "Mud", genre: "moon", bpm: 68, dark: true },
		{ id: "-wNhdjoF-6M", title: "Stay Another Day", artist: "East 17", genre: "moon", bpm: 82, dark: true },
		{ id: "AEyGZlBdkaA", title: "2000 Miles", artist: "Pretenders", genre: "moon", bpm: 120, dark: true },
		{ id: "wNfK819vnrQ", title: "If We Make It Through December", artist: "Phoebe Bridgers", genre: "moon", bpm: 72, dark: true },
		{ id: "vf4ZXBzbAio", title: "Christmas (Baby Please Come Home)", artist: "Darlene Love", genre: "moon", bpm: 126, dark: true },
		{ id: "5sy6ogvtszI", title: "Have Yourself a Merry Little Christmas", artist: "Judy Garland", genre: "moon", bpm: 70, dark: true },
		{ id: "JA0i1C0IPOk", title: "Christmas Will Break Your Heart", artist: "LCD Soundsystem", genre: "moon", bpm: 66, dark: true },
		{ id: "E8gmARGvPlI", title: "Last Christmas", artist: "Wham!", genre: "lovers", bpm: 108, jackpot: true },
		{ id: "nlR0MkrRklg", title: "Santa Tell Me", artist: "Ariana Grande", genre: "lovers", bpm: 96 },
		{ id: "Q_yuO8UNGmY", title: "Merry Christmas", artist: "Ed Sheeran and Elton John", genre: "lovers", bpm: 114 },
		{ id: "gset79KMmt0", title: "Snowman", artist: "Sia", genre: "lovers", bpm: 106 },
		{ id: "j-_1-uJ6Ml4", title: "One More Sleep", artist: "Leona Lewis", genre: "lovers", bpm: 116 },
		{ id: "wKhRnZZ0cJI", title: "The Christmas Song", artist: "Nat King Cole", genre: "lovers", bpm: 78 },
		{ id: "HTCFi4l3nkY", title: "Santa Baby", artist: "Eartha Kitt", genre: "lovers", bpm: 84 },
		{ id: "rDBfGrfUuug", title: "Stop the Cavalry", artist: "Jona Lewie", genre: "strength", bpm: 100 },
		{ id: "YyPJZNQXSms", title: "Hard Candy Christmas", artist: "Dolly Parton", genre: "strength", bpm: 76 },
		{ id: "ujvLa6l4BhE", title: "Someday at Christmas", artist: "Stevie Wonder", genre: "strength", bpm: 92 },
		{ id: "MHioIlbnS_A", title: "Christmas Eve / Sarajevo 12/24", artist: "Trans-Siberian Orchestra", genre: "strength", bpm: 120 },
		{ id: "76WFkKp8Tjs", title: "Santa Claus Is Comin' to Town", artist: "Bruce Springsteen", genre: "strength", bpm: 140 },
		{ id: "BxogPd1kPtA", title: "Mistletoe and Wine", artist: "Cliff Richard", genre: "strength", bpm: 122 },
		{ id: "qJ_MGWio-vc", title: "Little Drummer Boy", artist: "Pentatonix", genre: "strength", bpm: 82 }
	]
	/* SONGS:END */
});
// the snow and the decorations that need a script (leg 2): asked for here, so they arrive with the theme
var me = window.QF.themes.get('christmas'), s = document.createElement('script');
s.src = 'themes/christmas/snow.js?v=' + (me ? me.v : 1);
if (document.head) document.head.appendChild(s);
})();
