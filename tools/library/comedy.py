# The Comedy theme's picks (relay 2, leg 4, brief 12). build_theme.py reads this. The meanings of every field are at the
# top of christmas.py. To change a song or a message, change it here, then run:
#     python -I -X utf8 tools/library/build_theme.py comedy
# Comic songs, from the comedians' own channels, their labels, or YouTube's official audio channels for them. Found by web
# search and checked with YouTube's official oEmbed. The Moon here is "funny because it hurts".
# Anything whose joke is a group of people being lesser is left out. Any song the relay was not sure of is STRONG.
THEME = 'comedy'
NAME = 'Comedy'
JACKPOT = 'The Fool'
SIGNED = 'The Department'
STRONG = True
TOTAL = (25, 40)
EACH = 5
POOL = (5, 8)

MESSAGES = {
 'sun': [
  "The pie was aimed at the Department. You were only standing nearby. Have some.",
  "Laughing on your own in a room is allowed. The Department does it on Tuesdays.",
  "This joke has no moral. The Department looked everywhere and is delighted.",
 ],
 'star': [
  "Said as a joke, meant as a fact. The Department heard you the first time.",
  "The heckler had a point. The Department has thanked them and asked them to sit down.",
  "It is funny because somebody finally said it. The microphone is still on, should you need it.",
 ],
 'moon': [
  "It is funny because it hurts, and it hurts a little less because it is funny. Both are allowed.",
  "The mask is heavy. Put it down backstage. The Department likes the face underneath.",
  "You can laugh and be sad in the same minute. The Department has seen it done very well.",
 ],
 'lovers': [
  "Every double act needs someone who laughs before the end. The Department thinks you are that someone.",
  "Find the person who knows your worst joke and stays for it. Then stay for theirs.",
  "Timing is everything. Turning up is the rest. The Department has you down for both.",
 ],
 'strength': [
  "Tough crowd tonight. You walked on anyway. The Department was at the back, clapping.",
  "The brick wall has heard every joke there is and it is still standing. Lean on it.",
  "Everybody dies on stage at least once. The good ones get the bus home and try again.",
 ],
}

PICKS = [
 # ---------------------------------------------------------------- THE SUN, drawn as The Custard Pie
 dict(id="c1VWK1j2BwM", genre="sun", title="I'm the Urban Spaceman", artist="The Bonzo Dog Band", bpm=120, lang="clean", jackpot=True, channel="Bonzo Dog Band - Topic",
      reason="A very British bit of nonsense about a man who can do everything, with a good last twist."),
 dict(id="jMWuizMufrE", genre="sun", title="Eric the Half a Bee", artist="Monty Python", bpm=110, lang="clean", channel="Monty Python - Topic",
      reason="A tender love song to half an insect. Pure Python silliness."),
 dict(id="zb47CstE7R4", genre="sun", title="Mahna Mahna", artist="The Muppets", bpm=116, lang="clean", jackpot=True, channel="The Ed Sullivan Show",
      reason="Two pink creatures, one wild man and no real words. Almost nobody can hear it without joining in."),
 dict(id="jofNR_WkoCE", genre="sun", title="The Fox (What Does the Fox Say?)", artist="Ylvis", bpm=128, lang="clean", channel="TVNorge",
      reason="Two grown men ask one daft question with complete seriousness and a huge chorus."),
 dict(id="kLyK5v6qTNM", genre="sun", title="I Can't Go Back to Savoury Now", artist="John Shuttleworth", bpm=112, lang="clean", channel="John Shuttleworth - Topic",
      reason="A small tea time tragedy about starting pudding too soon. Gentle, homely and very British."),
 dict(id="9E-XoTNtFRw", genre="sun", title="Right Said Fred", artist="Bernard Cribbins", bpm=112, lang="clean", channel="Bernard Cribbins - Topic",
      reason="Three men, one awkward object and a great many cups of tea. A British comedy classic from 1962."),
 dict(id="8jPyg2pK11M", genre="sun", title="Every Tube Station Song", artist="Jay Foreman", bpm=150, lang="clean", channel="Map Men",
      reason="Every London Underground station in one breathless song. It is on Map Men, the channel Jay Foreman shares."),
 dict(id="3-Tp8mjIMbg", genre="sun", title="Dare to Be Stupid", artist="\"Weird Al\" Yankovic", bpm=150, lang="clean", channel="Weird Al Yankovic - Topic",
      reason="A joyful order to stop being sensible, built from proverbs turned upside down."),
 # ---------------------------------------------------------------- THE STAR, drawn as The Open Mic
 dict(id="buqtdpuZxvk", genre="star", title="Galaxy Song", artist="Monty Python", bpm=120, lang="listen", strong=True, channel="Monty Python",
      reason="The size of the universe set to a jolly tune, so your own troubles look small. LISTEN FIRST: it has one mild British swear word near the end, marked strong to be safe."),
 dict(id="oOlDewpCfZQ", genre="star", title="4 Chords", artist="The Axis of Awesome", bpm=100, lang="listen", strong=True, channel="The Axis of Awesome",
      reason="It proves that dozens of hit songs are the same four chords. LISTEN FIRST: believed clean, but it is a long medley so check for a stray word."),
 dict(id="8VKNF5mEXA4", genre="star", title="The Gas Man Cometh", artist="Flanders and Swann", bpm=125, lang="clean", channel="Flanders - Topic",
      reason="One small repair leads to another, all week long. Anyone who has had the builders in will know it is true."),
 dict(id="xBdF3E2NVI8", genre="star", title="It's a Jungle Out There", artist="Randy Newman", bpm=128, lang="clean", channel="Randy Newman",
      reason="A cheerful tune for a worried mind. The joke is that the worrier may have a point."),
 dict(id="k1BneeJTDcU", genre="star", title="Welcome to the Internet", artist="Bo Burnham", bpm=116, lang="listen", strong=True, channel="boburnham",
      reason="A fairground showman sells you everything, all of the time. LISTEN FIRST: dark images including death and violence, adult references and possible strong language."),
 dict(id="WLD8qQSlcqw", genre="star", title="Rock N Roll Nerd", artist="Tim Minchin", bpm=132, lang="listen", strong=True, channel="Tim Minchin",
      reason="A nice, comfortable man admits he will never be a rock star, and rocks anyway. LISTEN FIRST: not sure of every word."),
 dict(id="_lK4cX5xGiQ", genre="star", title="Tribute", artist="Tenacious D", bpm=100, lang="listen", strong=True, channel="tenaciousDVEVO",
      reason="They wrote the greatest song in the world, then forgot it, and are honest enough to say so. LISTEN FIRST: not sure whether this video version has strong words."),
 # ---------------------------------------------------------------- THE MOON, drawn as The Sad Mask: funny because it hurts (always Dark)
 dict(id="BQDDbesNPJ4", genre="moon", title="Not Perfect", artist="Tim Minchin", bpm=80, lang="listen", strong=True, dark=True, channel="Tim Minchin",
      reason="A quiet, funny song about a flawed home, body and mind that are still yours. LISTEN FIRST: other versions may carry a strong word, so check this 2025 one."),
 dict(id="GRinCeOBNwE", genre="moon", title="Hurt Feelings", artist="Flight of the Conchords", bpm=92, lang="listen", strong=True, dark=True, channel="Flight of the Conchords - Topic",
      reason="Two tough rappers admit that small slights really sting. LISTEN FIRST: not sure of every word."),
 dict(id="07kjwjeSYjk", genre="moon", title="Not Crying", artist="Flight of the Conchords", bpm=84, lang="clean", dark=True, channel="Flight of the Conchords - Topic",
      reason="A man being left insists that his face is wet for quite other reasons. Silly, and a bit too true."),
 dict(id="ObOqq1knVxs", genre="moon", title="That Funny Feeling", artist="Bo Burnham", bpm=84, lang="listen", strong=True, dark=True, channel="boburnham",
      reason="A soft list of absurd modern things that adds up to a real ache. LISTEN FIRST: bleak in mood, and not sure of every word."),
 dict(id="a0cCRRFi1aA", genre="moon", title="Skipper Dan", artist="\"Weird Al\" Yankovic", bpm=150, lang="listen", strong=True, dark=True, channel="alyankovicVEVO",
      reason="A gifted actor ends up telling the same bad jokes on a theme park boat. Funny because the dream was real. LISTEN FIRST: believed free of swearing, but check the low point of the story."),
 dict(id="9Rtvwu75K3I", genre="moon", title="The End of the Movie", artist="Crazy Ex-Girlfriend, featuring Josh Groban", bpm=80, lang="listen", strong=True, dark=True, channel="racheldoesstuff",
      reason="A grand ballad gently points out that life is not a film and does not tidy itself up. LISTEN FIRST: it comes at a low point in the series, so check the pictures as well as the words."),
 dict(id="cRTjksM3YAs", genre="moon", title="Man or Muppet", artist="Jason Segel and Walter", bpm=76, lang="clean", dark=True, channel="DisneyMusicVEVO",
      reason="A full power ballad about not knowing what you are. Ridiculous, and oddly moving."),
 dict(id="P_OPpfaFlUI", genre="moon", title="How Sweet to Be an Idiot", artist="Neil Innes", bpm=88, lang="clean", dark=True, channel="Neil Innes - Topic",
      reason="A gentle fool sings about being soft in a hard world. Funny at first, then it gets you."),
 # ---------------------------------------------------------------- THE LOVERS, drawn as The Double Act
 dict(id="jHCKCzjVAMs", genre="lovers", title="If I Didn't Have You", artist="Tim Minchin", bpm=120, lang="listen", strong=True, channel="Tim Minchin - Topic",
      reason="The most honest love song going: you are wonderful, and statistically there were others. LISTEN FIRST: not sure whether there is strong language."),
 dict(id="EqTxWtDN7A0", genre="lovers", title="You Grew on Me", artist="Tim Minchin", bpm=84, lang="listen", strong=True, channel="Tim Minchin",
      reason="Love that arrives slowly, described in the least romantic ways possible. LISTEN FIRST: it uses illness, including a tumour, as a comic picture of love."),
 dict(id="X3T1SDMzAb8", genre="lovers", title="The Most Beautiful Girl (In the Room)", artist="Flight of the Conchords", bpm=96, lang="clean", jackpot=True, channel="Flight of the Conchords - Topic",
      reason="A nervous man pays very careful compliments that never go too far. A comic favourite."),
 dict(id="tKjZuykKY1I", genre="lovers", title="I Believe in a Thing Called Love", artist="The Darkness", bpm=128, lang="clean", jackpot=True, channel="RHINO",
      reason="Huge guitars, huge high notes and a huge grin, from Lowestoft. In love and not embarrassed."),
 dict(id="aynCgnbbgbM", genre="lovers", title="If I Had $1,000,000", artist="Barenaked Ladies", bpm=112, lang="clean", jackpot=True, channel="Barenaked Ladies - Topic",
      reason="Two friends plan what they would buy for love, and most of it is daft. Warm all the way through."),
 dict(id="-CuOMpoY96Y", genre="lovers", title="Code Monkey", artist="Jonathan Coulton", bpm=124, lang="clean", channel="Jonathan Coulton - Topic",
      reason="A shy programmer with a dull job is quietly in love with the receptionist. Sweet and hopeful."),
 dict(id="cCnQIChYnYY", genre="lovers", title="Settle for Me", artist="Crazy Ex-Girlfriend, featuring Santino Fontana", bpm=120, lang="clean", channel="Crazy Ex-Girlfriend Cast - Topic",
      reason="A Fred and Ginger style number from a man happy to be second choice."),
 dict(id="lOgGEtPgreQ", genre="lovers", title="Emily Kane", artist="Art Brut", bpm=150, lang="listen", strong=True, channel="Art Brut",
      reason="A grown man is still not over his teenage sweetheart, and shouts it over loud guitars. LISTEN FIRST: believed clean, not sure of every word."),
 # ---------------------------------------------------------------- STRENGTH, drawn as The Brick Wall
 dict(id="X_-q9xeOgG4", genre="strength", title="Always Look on the Bright Side of Life", artist="Monty Python", bpm=116, lang="listen", strong=True, channel="Monty Python",
      reason="The great British answer to a very bad day: whistle. LISTEN FIRST: it has a strong word in one verse, and some jokes about death."),
 dict(id="ls3rD8VfiSY", genre="strength", title="Rize of the Fenix", artist="Tenacious D", bpm=140, lang="listen", strong=True, channel="tenaciousDVEVO",
      reason="Their film flopped, so they wrote a six minute epic about coming back. LISTEN FIRST: strong language is very likely."),
 dict(id="dOGkRiIc2NQ", genre="strength", title="Danny Don't You Know", artist="Ninja Sex Party", bpm=120, lang="listen", strong=True, channel="Ninja Sex Party - Topic",
      reason="A man goes back to tell his bullied younger self that it all turns out well. LISTEN FIRST: strong language is likely, and the band's name is cheeky."),
 dict(id="AEWJxRP5z7g", genre="strength", title="Life's a Happy Song", artist="The Muppets cast", bpm=132, lang="clean", jackpot=True, channel="Amy Adams - Topic",
      reason="Everything is easier with someone beside you. A big, silly, sincere lift."),
 dict(id="OG6HZMMDEYA", genre="strength", title="Anti-Depressants Are So Not a Big Deal", artist="Crazy Ex-Girlfriend, featuring Michael Hyatt", bpm=180, lang="listen", strong=True, channel="racheldoesstuff",
      reason="A full tap dance number that takes the shame out of getting help. LISTEN FIRST: not sure of every word."),
 dict(id="FrMdoHrKspE", genre="strength", title="Odds Are", artist="Barenaked Ladies", bpm=126, lang="clean", channel="Barenaked Ladies - Topic",
      reason="A list of terrible things that could happen, and the good news that they probably will not."),
 dict(id="XOnqh7LplTs", genre="strength", title="The Swimming Song", artist="Loudon Wainwright III", bpm=112, lang="clean", channel="Loudon Wainwright III - Topic",
      reason="A man who might have gone under is very proud that he swam instead. Dry, cheerful and brave."),
]

LEFT_OUT = [
 ("The Ballad of Barry and Freda", "Victoria Wood", "Only fans' uploads were found, no BBC or label one."),
 ("You Stupid Bitch", "Crazy Ex-Girlfriend", "The title itself is a swear word."),
 ("A Diagnosis", "Crazy Ex-Girlfriend", "Official upload exists, but in the story it follows a suicide attempt, so left out to be safe."),
 ("Sad", "Bo Burnham", "Official audio exists, but believed to joke about atrocities. In doubt, left out."),
 ("Amish Paradise", "\"Weird Al\" Yankovic", "The joke is a religious group."),
 ("Word Crimes", "\"Weird Al\" Yankovic", "Contains a word used as an insult about disability."),
 ("You Don't Love Me Anymore", "\"Weird Al\" Yankovic", "The joke is violence from a partner. In doubt, left out."),
 ("Lumberjack Song", "Monty Python", "The joke leans on a man in women's clothes and being rejected for it."),
 ("National Brotherhood Week", "Tom Lehrer", "Satire of prejudice, but it lists groups who hate each other. In doubt, left out."),
 ("National Express", "The Divine Comedy", "Has a joke about a woman's weight."),
]
SPARES = [
 ('bYoa6ilcxSo', 'sun', 'Joy Division Oven Gloves', 'Half Man Half Biscuit', "the band's own"),
 ('swmuqGWgZCc', 'sun', 'Dogs Like Socks', 'Psychostick', "the band's own"),
]
