# The Ren theme's picks (relay 2, leg 4, brief 12). build_theme.py reads this. The meanings of every field are at the
# top of christmas.py. To change a song or a message, change it here, then run:
#     python -I -X utf8 tools/library/build_theme.py ren
# From Clive's own list first, then web search; every song checked with YouTube's official oEmbed.
# both=True: a song of the usual mix that belongs here too (it keeps its own card message, and is never STRONG).
# Every other song is marked STRONG, because the relay cannot listen and Ren says what Ren means.
import runpy
from pathlib import Path

THEME = 'ren'
NAME = 'Ren'
JACKPOT = 'The Standing Ovation'
SIGNED = 'The Department'
STRONG = True
TOTAL = (25, 40)
EACH = 5
POOL = (5, 8)

MESSAGES = {
 'sun': [
  "The night staff report laughter on the ward. No action will be taken. Please continue.",
  "Good moods found after midnight do not need to be handed in. This one is yours.",
  "The lamp has been left on for no medical reason. Enjoy it.",
 ],
 'star': [
  "Your chart has been read by someone who believed it. That is most of the treatment.",
  "The truth came in at 3am without an appointment. The Department found it a chair.",
  "Not every answer arrives in office hours. The Department stayed on for this one.",
 ],
 'moon': [
  "It is quiet on this corridor, and it is not empty. The Department is at the desk by the door.",
  "Long nights are still made of minutes. This song will sit with you for a few of them.",
  "You are not a difficult case. You are a person having a hard night. The lamp is on.",
 ],
 'lovers': [
  "Two chairs, one bed, terrible tea. The Department considers this one of the great love stories.",
  "Somebody would sit in the plastic chair for you. The Department has seen the list.",
  "Visiting hours have been extended until further notice. Bring only yourself.",
 ],
 'strength': [
  "The double doors swing both ways. You came in. The Department has every faith in the other direction.",
  "You got up again. Nobody clapped, so the Department has made a note to.",
  "Progress on this ward is measured in very small steps. Today's has been counted.",
 ],
}

def mix(id, genre, title, artist, bpm, channel, reason, **more):
	return dict(id=id, genre=genre, title=title, artist=artist, bpm=bpm, lang=more.pop('lang', 'listen'), both=True, channel=channel, reason=reason, **more)
def new(id, genre, title, bpm, reason, artist='Ren', channel='Ren', **more):
	return dict(id=id, genre=genre, title=title, artist=artist, bpm=bpm, lang='listen', strong=True, channel=channel, reason=reason, **more)

PICKS = [
 # ---------------------------------------------------------------- THE SUN, drawn as The Lamp
 mix('rV8U73JHs0Q', 'sun', 'Life Is Funny', 'Ren', 92, 'Ren', "Already in your usual mix, and the title is the whole Department.", jackpot=True),
 mix('5vbA514eVDc', 'sun', 'Praise You (Fatboy Slim cover)', 'The Big Push', 110, 'The Big Push', "Ren's street band. Already in your usual mix.", lang='clean'),
 mix('3e-P8pFFpiI', 'sun', 'Mambo No. 5 (Lou Bega cover)', 'The Big Push', 174, 'The Big Push', "A busk that turned into a party. Already in your usual mix.", lang='clean'),
 mix('EQAUupOFarw', 'sun', 'Bongo Bong (Manu Chao cover)', 'The Big Push', 120, 'The Big Push', "Already in your usual mix.", lang='clean'),
 mix('CQCSDq7y_wM', 'sun', 'Higher Ground (Stevie Wonder cover)', 'The Big Push', 126, 'The Big Push', "Already in your usual mix.", lang='clean'),
 new('mLvAGjhDssc', 'sun', 'Losing It (FISHER rap version)', 125, "A dance record with someone talking very fast on top of it. LISTEN FIRST."),
 new('FmaBhsRfhIw', 'sun', 'Truth Or Dare', 100, "With The Skinner Brothers. LISTEN FIRST.", artist='Ren and The Skinner Brothers'),
 # ---------------------------------------------------------------- THE STAR, drawn as The Chart
 mix('pj6VSU2Xye4', 'star', 'Englishman in New York (Sting cover)', 'Ren and The Big Push', 102, 'Ren', "Already in your usual mix.", lang='clean', jackpot=True),
 mix('JwtEOp7pC1A', 'star', 'Bittersweet Symphony (The Verve cover)', 'Ren', 86, 'Ren', "Already in your usual mix.", lang='clean', jackpot=True),
 mix('u1qtyMPokZM', 'star', 'So The Story Goes...', 'Ren x The Skinner Brothers', 98, 'Ren', "Already in your usual mix."),
 new('0ivQwwgW4OY', 'star', 'Money Game', 90, "The first of three about what money does to people. LISTEN FIRST."),
 new('YonS9_QJbp8', 'star', 'Money Game, Part 2', 92, "The one that builds, and says the most. LISTEN FIRST."),
 new('nyWbun_PbTc', 'star', 'Money Game, Part 3', 92, "The last of the three: one man's life, told by what he bought. LISTEN FIRST: it does not end gently."),
 new('YzsTdLIcbzU', 'star', 'Genesis', 88, "From your own list. LISTEN FIRST."),
 new('1T_fLytBFM4', 'star', 'The Hunger', 94, "From your own list: wanting it, plainly said. LISTEN FIRST."),
 # ---------------------------------------------------------------- THE MOON, drawn as The Night Window (always Dark)
 new('s_nc1IVoMxc', 'moon', 'Hi Ren', 90, "The one that made people stop: a person arguing with the voice in their own head, and finding a way to live beside it. LISTEN FIRST: it is about mental illness and goes very dark before it turns.", dark=True),
 mix('MTn_bhTVr2U', 'moon', "Vincent's Tale (Starry Night)", 'Ren', 84, 'Ren', "Already in your usual mix.", dark=True),
 mix('hCsQDY8A6og', 'moon', "It's Alright", 'Ren', 80, 'Ren', "Already in your usual mix.", dark=True),
 mix('oh_LEefPGf0', 'moon', 'How to Be Me', 'Ren', 76, 'Ren - Topic', "Already in your usual mix.", dark=True),
 mix('6e4Abttm0Fs', 'moon', 'Children Of The Moon', 'Ren', 90, 'Ren', "Already in your usual mix.", dark=True),
 new('SYto6vfUwXo', 'moon', 'Diazepam', 80, "Named after a medicine people get stuck on. LISTEN FIRST, and carefully: say no if it sits badly.", channel='Ren - Topic', dark=True),
 # ---------------------------------------------------------------- THE LOVERS, drawn as The Two Chairs
 mix('7KejhE8xQHg', 'lovers', 'Love Music, Pt. 1', 'Ren', 90, 'Ren - Topic', "Already in your usual mix.", jackpot=True),
 mix('XAvFmlLtCA4', 'lovers', 'Love Music, Pt. 2', 'Ren', 94, 'Ren - Topic', "Already in your usual mix.", jackpot=True),
 new('OjElKx6q2Wc', 'lovers', 'Love Music, Pt. 3', 92, "The third of the four. LISTEN FIRST."),
 mix('jmOdhbC6BZc', 'lovers', 'What Went Wrong', 'Ren and Sam Tompkins', 82, 'Ren', "Already in your usual mix.", jackpot=True),
 mix('h4x-qbRs5Jc', 'lovers', 'What Does Your Love Look Like?', 'Token and Ren', 88, 'tokenhiphop', "Already in your usual mix."),
 new('2W-MXP8B5zk', 'lovers', 'Blind Eyed (live)', 80, "Two friends and one microphone. LISTEN FIRST.", artist='Ren and Sam Tompkins'),
 new('vUEApVTH9_A', 'lovers', "Can't Help Falling In Love (Elvis Presley cover)", 70, "An old promise, sung plainly. LISTEN FIRST: probably clean, marked STRONG to be safe."),
 # ---------------------------------------------------------------- STRENGTH, drawn as The Double Doors
 mix('n7jsWZmHhcM', 'strength', 'Hold On', 'Ren', 76, 'Ren', "Already in your usual mix. The title is the advice.", lang='clean', jackpot=True),
 mix('6_hnhVDtzTY', 'strength', 'Power', 'Ren', 96, 'Ren', "Already in your usual mix.", jackpot=True),
 mix('XjN7TZh-UY0', 'strength', 'Down On The Beat', 'Ren featuring Viktus', 100, 'Ren', "Already in your usual mix."),
 new('tB-JGSdBerE', 'strength', 'Illest Of Our Time', 95, "From your own list. Fast, funny and very sure of itself, from someone who was ill for years. LISTEN FIRST."),
 new('bEVfqR5PJE8', 'strength', 'Wildfire', 96, "Picked by its title. LISTEN FIRST."),
 new('EGgowW6AOyw', 'strength', 'Do You Believe', 90, "Picked by its title. LISTEN FIRST."),
] + runpy.run_path(str(Path(__file__).with_name('inpatient.py')))['picks']('ren')

LEFT_OUT = [
 ('Sick Boi', 'Ren', "In your own list, for your yes: it is about being very ill and not being believed, and its words may be too raw for a stranger's evening. https://www.youtube.com/watch?v=3Q6uCrpzbPY"),
 ('Seven Sins', 'Ren', 'In your own list, for your yes. https://www.youtube.com/watch?v=bXS2MF5XW60'),
 ('Murderer', 'Ren', 'In your own list, for your yes: the title alone needs one. https://www.youtube.com/watch?v=hscHqw7CIFo'),
 ('Slaughter House', 'Ren', 'In your own list, for your yes: the title alone needs one. https://www.youtube.com/watch?v=_fTylzY3RsU'),
 ('Animal Flow', 'Ren', 'In your own list, for your yes. https://www.youtube.com/watch?v=F4mUnmFbVNg'),
 ('End of The World', 'Ren', 'In your own list, for your yes. https://www.youtube.com/watch?v=O7ICrxgpmlI'),
 ("Jenny's Tale and Violet's Tale", 'Ren', 'Great storytelling about killing and a violent home. For your yes, with a proper look first. https://www.youtube.com/watch?v=ZT4PtvgakLU and https://www.youtube.com/watch?v=a4R9Vk5_CbU'),
 ("Screech's Tale", 'Ren', 'The end of the same story. Left out with the other two.'),
 ('Su!cIde', 'Ren', 'Left out for its title. A fruit machine should not deal that word to somebody having a bad night.'),
 ('In My Baggie', 'Ren', 'About cannabis.'),
]
SPARES = [
 ('X--PXyB1Zw0', 'sun', 'Ctrl Alt Delete', 'Ren and The Skinner Brothers', 'Ren'),
 ('jrjp4Du0rEc', 'star', 'What You Want', 'Ren', 'Ren'),
 ('Uq3Z6D74dSA', 'star', 'Money Ties', 'Ren', 'Ren'),
 ('hVuTGHClU_A', 'moon', 'Lost All Faith', 'Ren', 'Ren'),
 ('INheMTgUsuI', 'lovers', 'Love Music, Pt. 4', 'Ren', 'Ren'),
 ('4Vn_N5IHHoc', 'lovers', 'Chalk Outlines', 'Ren and Chinchilla', 'Ren'),
 ('oqRaADSdJLE', 'lovers', 'Back on 74 / Message in a Bottle', 'Ren', 'Ren'),
 ('NdSLsRKnafI', 'strength', 'Eden', 'Ren', 'Ren'),
 ('wukFdoXRZKM', 'strength', 'Heretic', 'Ren', 'Ren'),
]
