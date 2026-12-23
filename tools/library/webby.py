# The Chris Webby theme's picks (relay 2, leg 4, brief 12). build_theme.py reads this. The meanings of every field are at
# the top of christmas.py. To change a song or a message, change it here, then run:
#     python -I -X utf8 tools/library/build_theme.py webby
# None of these was in Clive's list, so all were found by web search and checked with YouTube's official oEmbed.
# ForTheBurbs is Chris Webby's own channel. "Chris Webby - Topic" is YouTube's own official audio channel for the artist.
# EVERY SONG IS STRONG and LISTEN FIRST: the shops mark nearly all of them as having strong words.
import runpy
from pathlib import Path

THEME = 'webby'
NAME = 'Chris Webby'
JACKPOT = 'The Last Wednesday Tape'
SIGNED = 'The Department'
STRONG = True
TOTAL = (25, 40)
EACH = 5
POOL = (5, 8)

MESSAGES = {
 'sun': [
  "Take one was perfect. The Department asked for take two purely because it was fun.",
  "The neighbours have been informed that joy is taking place in the basement until late.",
  "The desk lamp is on, the tape is turning and nobody needs you to be anywhere.",
 ],
 'star': [
  "Say it once, plainly, into the good microphone. The Department was recording and it was worth it.",
  "An honest line does not need a second verse. The Department is keeping this one.",
  "The first draft was the true one. Leave the mistake in. That is where you can hear a person.",
 ],
 'moon': [
  "Some things only get said after midnight with the headphones on. The Department is listening.",
  "Heavy nights sound better with company. The Department has pulled up the other chair.",
  "You can leave a silence on the tape. It is still part of the song, and so are you.",
 ],
 'lovers': [
  "Two mugs on the desk. One is yours. The Department would like it noted that somebody made it.",
  "Home is whoever turns the volume down when you walk in, and then up again.",
  "Someone still plays the tape you made them. The Department has heard it through the wall.",
 ],
 'strength': [
  "Turning up every week is the whole trick. The Department checked, and there is no other trick.",
  "Nobody is coming to press record for you. Good news: your finger is already on it.",
  "Small room, big plans. The Department has measured both and is not worried about you.",
 ],
}

def new(id, genre, title, bpm, reason, channel='Chris Webby - Topic', artist='Chris Webby', **more):
	return dict(id=id, genre=genre, title=title, artist=artist, bpm=bpm, lang='listen', strong=True, channel=channel, reason=reason + ' LISTEN FIRST.', **more)

PICKS = [
 # ---------------------------------------------------------------- THE SUN, drawn as The Desk Lamp
 new('0mk6ttUbs7c', 'sun', 'Friend Like Me', 100, "Picked by its title: the famous genie song's name, and a daft place to start.", jackpot=True),
 new('qykM6H4g5tw', 'sun', 'Wild Things', 92, "Picked by its title, for the noisy card.", jackpot=True),
 new('ghpCJ375f5M', 'sun', 'Jurassic Park', 94, "Dinosaurs. The Department asked no further questions."),
 new('0uGDwE8P6V8', 'sun', 'Optimus Rhyme', 96, "The best pun in the theme."),
 new('scQakuyi0G0', 'sun', "Can't Complain", 92, "With Anoyd. Picked by its title: a good day, admitted to.", artist='Chris Webby featuring Anoyd'),
 new('6mGUa8_MmOw', 'sun', 'Rookie Of The Year', 95, "Picked by its title: early days and high hopes.", jackpot=True),
 # ---------------------------------------------------------------- THE STAR, drawn as The Microphone
 new('_ZWCDIEtKLc', 'star', 'Last Wednesday (Intro)', 90, "The song the jackpot is named after: new music on the last Wednesday of the month.", channel='ForTheBurbs', jackpot=True),
 new('S3i8k_VrcvI', 'star', 'Raw Thoughts', 90, "The start of the series where Chris Webby says what is on the list, with no chorus to hide in.", channel='ForTheBurbs', jackpot=True),
 new('eW9xH3feKEo', 'star', 'Raw Thoughts VII', 90, "The same idea, some years on.", channel='ForTheBurbs'),
 new('mlqp-xNUbNE', 'star', 'North Of Richmond (Remix)', 90, "An answer to a song about being worked hard and paid little.", channel='ForTheBurbs'),
 new('mmQ7P9b3A7A', 'star', 'Our Planet', 84, "With Bria Lee. About looking after the place; its video points people to conservation charities.", artist='Chris Webby featuring Bria Lee'),
 new('Jyd6HX3upLw', 'star', "That's Life", 90, "Picked by its title."),
 new('3V3yacdJybA', 'star', 'Story Of My Life', 88, "Picked by its title."),
 new('cvXK6yseMSk', 'star', 'Flawed', 84, "With Skrizzly Adams. Picked by its title: honest about not being finished.", artist='Chris Webby featuring Skrizzly Adams'),
 # ---------------------------------------------------------------- THE MOON, drawn as The Headphones (always Dark)
 new('w2DSJRy15UY', 'moon', 'Running In Circles', 84, "With Bria Lee. Picked by its title, for the nights that repeat.", artist='Chris Webby featuring Bria Lee', dark=True),
 # ---------------------------------------------------------------- THE LOVERS, drawn as The Two Mugs (love of home and of people)
 new('97jmQg6NzWg', 'lovers', 'Where I Belong', 88, "Picked by its title: love of a place and the people in it."),
 new('a9kc9UwflRE', 'lovers', 'Homebound', 86, "With Bria Lee. Picked by its title: on the way back to somebody.", artist='Chris Webby featuring Bria Lee'),
 new('0bhChSq9pwg', 'lovers', 'Way Home', 88, "Picked by its title."),
 new('NEBpUMJx3HA', 'lovers', 'Imperfect', 82, "With Jaye Michelle. Picked by its title: loved as you are.", artist='Chris Webby featuring Jaye Michelle'),
 new('xLBReZ1qjpA', 'lovers', 'Lullaby', 78, "With Bria Lee. Picked by its title.", artist='Chris Webby featuring Bria Lee'),
 # ---------------------------------------------------------------- STRENGTH, drawn as The Faders
 new('mJZJP7Cmp_c', 'strength', 'On My Way', 94, "Picked by its title.", jackpot=True),
 new('wrxVQZYAu5U', 'strength', 'Day By Day', 90, "One at a time, which is the only way they come.", channel='ForTheBurbs', jackpot=True),
 new('l1KB29Rjr5w', 'strength', 'Survivor', 90, "With BENNETT. Picked by its title.", artist='Chris Webby featuring BENNETT'),
 new('P9GCRHhdQ0I', 'strength', 'Unstoppable', 94, "With Ekoh. Picked by its title.", artist='Chris Webby featuring Ekoh'),
 new('5wD8sgydvNY', 'strength', 'Stand Up', 92, "Picked by its title.", jackpot=True),
 new('WZympNnYKKw', 'strength', 'Hold My Ground', 90, "Picked by its title."),
 new('D_IUK7_Qr-s', 'strength', 'Legends Never Die', 90, "Picked by its title."),
] + runpy.run_path(str(Path(__file__).with_name('inpatient.py')))['picks']('webby')

LEFT_OUT = [
 ('Caskets', 'Ren and Chris Webby', 'Left out for its title, for your yes. https://www.youtube.com/watch?v=Hd19DLlHA7w'),
 ('Dr Meyers', 'Ren and Chris Webby', 'The relay could not find out what it is about. For your yes. https://www.youtube.com/watch?v=GKTthHxp9_A'),
 ('Madhouse', 'Ren and Chris Webby', 'One word for a hospital too many. For your yes. https://www.youtube.com/watch?v=7meWEiJEHeI'),
]
SPARES = [
 ('4t9mGOFTLvc', 'star', 'A Tale Of 2 Kings', 'Chris Webby featuring Tech N9ne', 'ForTheBurbs'),
 ('LOWbQqIi7-A', 'star', 'University Of Life', 'Chris Webby featuring Madi Wolf', 'Chris Webby - Topic'),
 ('4Eu-bpiyjzM', 'star', 'Fill A Book', 'Chris Webby', 'Chris Webby - Topic'),
 ('3Fvo4FkDj64', 'star', 'Stuck In My Ways', 'Chris Webby', 'Chris Webby - Topic'),
 ('SPcKdAbtMN0', 'strength', 'Paved In Gold', 'Chris Webby featuring Rittz', 'Chris Webby - Topic'),
 ('e66yBDkBBLk', 'strength', 'HipHop Legend', 'Chris Webby', 'Chris Webby - Topic'),
]
