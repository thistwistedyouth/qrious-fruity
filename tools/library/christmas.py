# The Christmas theme's picks (relay 2, leg 1, brief 09). build_theme.py reads this.
# To change a song or a message, change it here, then run:
#     python -I -X utf8 tools/library/build_theme.py christmas
#
# Every song is an OFFICIAL UPLOAD: the artist's own channel, their label's, a Vevo channel, or YouTube's own
# "Topic" channel for the artist. The channel is written beside each, as YouTube's oEmbed gave it.
# Found by web search and checked with YouTube's official oEmbed. Nothing read YouTube's pages by program.
# genre: sun (the big daft ones), star (the honest ones), moon (missing someone: always Dark),
#        lovers (love), strength (keep going).
# bpm: ESTIMATED, rounded. Not measured. start: seconds to skip; 0 means start at the start.
# lang: 'clean' = no strong language to the relay's knowledge of the song;
#       'listen' = the relay is NOT SURE of the words, so Clive should listen first;
#       'watch'  = the words are fine but the VIDEO may show something hard, so Clive should watch first.
#       Nobody could listen to or watch any of these: the relay works from text.
# jackpot: in this theme's jackpot pool ("JACKPOT: The Sixpence"). 5 to 8 of the best loved. Never a Dark one.
# message: only if the song should carry its own card message. Without one it takes one of the theme's shared
#       three for its card (MESSAGES below).

THEME = 'christmas'
NAME = 'Christmas'
JACKPOT = 'The Sixpence'
SIGNED = 'The Department'
STRONG = False          # no strong language in this theme
TOTAL = (25, 60)        # how many songs (40 until brief 18: Clive, 24 Dec 2026, "can we add any other Xmas songs?")
EACH = 5                # at least this many for each card
POOL = (5, 8)           # the jackpot pool

# The shared card messages: 3 for each card. Words other people read, so every one goes through both gates
# (tools/gate/test.js reads them from public/themes/christmas/theme.js on every save).
MESSAGES = {
 'sun': [
  "The Department has reviewed the evidence and finds you permitted to enjoy this. No further forms are required.",
  "Official finding: daft joy counts. Sing the wrong words loudly. The Department will not correct you.",
  "Filed under glad tidings. You do not have to earn a good moment. Here is one, signed for.",
 ],
 'star': [
  "The honest version of Christmas is allowed here. Whatever yours looks like this year, it is on file as real.",
  "Nobody's Christmas matches the advert. The Department has checked. Yours is the correct size.",
  "A true thing, wrapped badly: you got through another year. The Department noticed.",
 ],
 'moon': [
  "Someone is missing from most tables. The Department has set a place. Sit beside it as long as you like.",
  "Missing someone is love with nowhere to go tonight. The Department has left a light on for it.",
  "You do not have to be merry. You only have to be here. The Department is glad that you are.",
 ],
 'lovers': [
  "The Department notes that someone, somewhere, is glad you exist. The paperwork on this is extensive.",
  "Mistletoe is optional. Being kind to the person next to you is standard issue.",
  "Love at Christmas is mostly turning up. The Department has you down as present.",
 ],
 'strength': [
  "It takes two to pull a cracker. The Department is holding the other end. Pull when ready.",
  "You have carried a lot to get to this week. Put one thing down. The Department will mind it.",
  "Keep going at your own pace. Even the reindeer stop for a carrot.",
 ],
}

PICKS = [
 # ---------------------------------------------------------------- THE SUN, drawn as The Bauble (the big daft ones)
 dict(id='yXQViqx6GMY', genre='sun', title='All I Want for Christmas Is You', artist='Mariah Carey', bpm=150, lang='clean', jackpot=True, channel='MariahCareyVEVO',
      reason="The biggest one there is. The 1994 video."),
 dict(id='PTslBTBl1X8', genre='sun', title='Merry Xmas Everybody', artist='Slade', bpm=130, lang='clean', jackpot=True, channel='Slade Official',
      reason="The shout that starts a British Christmas. The band's own animated video."),
 dict(id='IJPc7esgvsA', genre='sun', title='I Wish It Could Be Christmas Everyday', artist='Wizzard', bpm=140, lang='clean', jackpot=True, channel='RHINO',
      reason="Glitter, a choir of children and a cash till. On Rhino, the label's channel."),
 dict(id='N-PyWfVkjZc', genre='sun', title='Merry Christmas Everyone', artist="Shakin' Stevens", bpm=102, lang='clean', jackpot=True, channel='ShakinStevensVEVO',
      reason="Snow is falling, all around. Pure cheer."),
 dict(id='IbRtGMm96F8', genre='sun', title='Step Into Christmas', artist='Elton John', bpm=144, lang='clean', jackpot=True, channel='EltonJohnVEVO',
      reason="An invitation, played at full tilt."),
 dict(id='TFsZy9t-qDc', genre='sun', title="Rockin' Around the Christmas Tree", artist='Brenda Lee', bpm=140, lang='clean', jackpot=True, channel='BrendaLeeVEVO',
      reason="Recorded in 1958. The official video was made for its 65th year."),
 dict(id='N8NcQzMQN_U', genre='sun', title='Feliz Navidad', artist='José Feliciano', bpm=150, lang='clean', channel='JoseFelicianoVEVO',
      reason="Two lines, two languages, and nothing else needed. Official audio, not a video."),
 dict(id='OR07r0ZMFb8', genre='sun', title='Christmas in Hollis', artist='Run-DMC', bpm=96, lang='clean', channel='RUNDMCVEVO',
      reason="Christmas in Queens, with a found wallet handed back. Daft and kind."),
 dict(id='lrVg1toMzuo', genre='sun', title="Christmas Time (Don't Let the Bells End)", artist='The Darkness', bpm=134, lang='listen', channel='RHINO',
      reason="Gloriously daft. LISTEN FIRST: no swear words, but the title and chorus are deliberate rude puns."),
 dict(id='YiadNVhaGwk', genre='sun', title='Run Rudolph Run', artist='Chuck Berry', bpm=152, lang='clean', channel='ChuckBerryVEVO',
      reason="Rock and roll with a reindeer in it. The official animated video."),
 # brief 18 (24 Dec 2026): five more for The Bauble. YouTube's look-up says each exists and may be embedded; none could be
 # tried in the player from the session that added them, so try them: node tools/library/plays.mjs ID ID
 dict(id='94Ye-3C1FC8', genre='sun', title='Wonderful Christmastime', artist='Paul McCartney', bpm=95, lang='clean', channel='PaulMcCartneyVEVO',
      reason="Simply having one. A synthesiser, a pub and a moon that is feeling right. NOT TRIED IN THE PLAYER (brief 18)."),
 dict(id='EM2Fnp_qnE8', genre='sun', title='Underneath the Tree', artist='Kelly Clarkson', bpm=160, lang='clean', channel='kellyclarksonVEVO',
      reason="A newer one that earned its place among the old ones. Big, bright and fast. NOT TRIED IN THE PLAYER (brief 18)."),
 dict(id='Z0ajuTaHBtM', genre='sun', title='Jingle Bell Rock', artist='Bobby Helms', bpm=120, lang='clean', channel='Bobby Helms - Topic',
      reason="From 1957, and still the one that gets a kitchen dancing. A Topic upload: a still picture. NOT TRIED IN THE PLAYER (brief 18)."),
 dict(id='73UqDX_quk0', genre='sun', title="It's the Most Wonderful Time of the Year", artist='Andy Williams', bpm=100, lang='clean', channel='AndyWilliamsVEVO',
      reason="The waltz that opens the season, sung on his own television show. NOT TRIED IN THE PLAYER (brief 18)."),
 dict(id='0bhsXykXxfg', genre='sun', title="It's Beginning to Look a Lot Like Christmas", artist='Michael Bublé', bpm=96, lang='clean', channel='Michael Bublé',
      reason="The voice the shops put on in November. His own channel's official video. NOT TRIED IN THE PLAYER (brief 18)."),

 # ---------------------------------------------------------------- THE STAR, drawn as The Tree Star (the honest ones)
 dict(id='fCNvZqpa-7Q', genre='star', title='White Wine in the Sun', artist='Tim Minchin', bpm=76, lang='listen', channel='Tim Minchin',
      reason="An honest song about family at Christmas from someone who does not believe in the rest. LISTEN FIRST: the song is clean as far as the relay knows, but it could not hear which performance this is."),
 dict(id='yfY4b1NszpY', genre='star', title='I Believe in Father Christmas', artist='Greg Lake', bpm=108, lang='watch', channel='OfficialGregLake',
      reason="The Christmas you were promised and the one you got. WATCH FIRST: the original video shows real war news film near its end."),
 dict(id='uSjq7x67kzM', genre='star', title='Driving Home for Christmas', artist='Chris Rea', bpm=90, lang='clean', channel='Chris Rea',
      reason="The truth of Christmas is mostly a traffic jam and wanting to be there. His own channel's lyric video."),
 dict(id='z1rYmzQ8C9Q', genre='star', title='Christmas Lights', artist='Coldplay', bpm=78, lang='clean', channel='Coldplay',
      reason="Starts after a row and ends hopeful. It does not pretend."),
 dict(id='JDhhCArk1H8', genre='star', title='Just Like Christmas', artist='Low', bpm=126, lang='clean', channel='Low',
      reason="It did not feel like Christmas at all, and then it did. Two minutes, no fuss."),
 dict(id='29v-7IFq_Zs', genre='star', title='Christmas in the Room', artist='Sufjan Stevens', bpm=100, lang='clean', channel='Sufjan Stevens',
      reason="No gifts, no tree, just two people in a room. Official audio."),
 dict(id='lCpXMy5GalI', genre='star', title='Peace on Earth / Little Drummer Boy', artist='Bing Crosby and David Bowie', bpm=84, lang='clean', channel='BingCrosbyVEVO',
      reason="Two people who should not fit, fitting. From the 1977 television special; it may open with some talk."),
 dict(id='v5ryZdpEHqM', genre='star', title='White Christmas', artist='Bing Crosby', bpm=70, lang='clean', channel='BingCrosbyVEVO',
      reason="The honest heart of it: wishing for a Christmas like the ones he used to know. Added in brief 18. NOT TRIED IN THE PLAYER (brief 18)."),

 # ---------------------------------------------------------------- THE MOON, drawn as The Candle (missing someone: all Dark)
 dict(id='OLHxxBTl71I', genre='moon', title='River', artist='Joni Mitchell', bpm=98, lang='clean', dark=True, channel='Joni Mitchell',
      reason="It is coming on Christmas and she wants to skate away. The song for anyone who does."),
 dict(id='B6WnnZRSKYs', genre='moon', title='Blue Christmas', artist='Elvis Presley', bpm=94, lang='clean', dark=True, channel='ElvisPresleyVEVO',
      reason="Missing someone, said plainly. Official audio."),
 dict(id='NJ6kJ7GWtv0', genre='moon', title='Lonely This Christmas', artist='Mud', bpm=68, lang='clean', dark=True, channel='Mud',
      reason="Lonely and cold, in a big daft voice. It has a spoken verse in the middle."),
 dict(id='-wNhdjoF-6M', genre='moon', title='Stay Another Day', artist='East 17', bpm=82, lang='clean', dark=True, channel='London Records',
      reason="A plea to someone not to go. Written about the loss of the writer's brother; the words do not say so."),
 dict(id='AEyGZlBdkaA', genre='moon', title='2000 Miles', artist='Pretenders', bpm=120, lang='clean', dark=True, channel='RHINO',
      reason="Someone is a long way away at Christmas. Widely understood to be about a bandmate who died."),
 dict(id='wNfK819vnrQ', genre='moon', title='If We Make It Through December', artist='Phoebe Bridgers', bpm=72, lang='clean', dark=True, channel='Dead Oceans',
      reason="Merle Haggard's song about being laid off before Christmas, sung very quietly. Official audio on her label's channel."),
 dict(id='vf4ZXBzbAio', genre='moon', title='Christmas (Baby Please Come Home)', artist='Darlene Love', bpm=126, lang='clean', dark=True, channel='DarleneLoveVEVO',
      reason="The loudest way anyone has ever missed someone."),
 dict(id='5sy6ogvtszI', genre='moon', title='Have Yourself a Merry Little Christmas', artist='Judy Garland', bpm=70, lang='clean', dark=True, channel='Judy Garland - Topic',
      reason="The original, sung to comfort a child who is losing her home. YouTube's own Topic upload: a still picture."),
 dict(id='JA0i1C0IPOk', genre='moon', title='Christmas Will Break Your Heart', artist='LCD Soundsystem', bpm=66, lang='listen', dark=True, channel='LCD Soundsystem - Topic',
      reason="Bleak and kind: it says the hard part out loud and stays anyway. LISTEN FIRST: the relay believes there is no swearing but is not certain. A Topic upload."),
 dict(id='7Rv3wfwIVBc', genre='moon', title='Please Come Home for Christmas', artist='Eagles', bpm=66, lang='clean', dark=True, channel='Eagles',
      reason="Bells will be ringing, and he is on his own. Official audio: a still picture. Added in brief 18. NOT TRIED IN THE PLAYER (brief 18)."),

 # ---------------------------------------------------------------- THE LOVERS, drawn as The Mistletoe (love)
 dict(id='E8gmARGvPlI', genre='lovers', title='Last Christmas', artist='Wham!', bpm=108, lang='clean', jackpot=True, channel='WhamVEVO',
      reason="A heart given away, and the best jumpers in pop."),
 dict(id='nlR0MkrRklg', genre='lovers', title='Santa Tell Me', artist='Ariana Grande', bpm=96, lang='clean', channel='ArianaGrandeVevo',
      reason="Asking whether this one is real before falling for it. Wise."),
 dict(id='Q_yuO8UNGmY', genre='lovers', title='Merry Christmas', artist='Ed Sheeran and Elton John', bpm=114, lang='clean', channel='Ed Sheeran',
      reason="Two friends being silly together, with a verse for the people who are not here."),
 dict(id='gset79KMmt0', genre='lovers', title='Snowman', artist='Sia', bpm=106, lang='clean', channel='Sia',
      reason="A love song to someone who might melt. Tender and odd."),
 dict(id='j-_1-uJ6Ml4', genre='lovers', title='One More Sleep', artist='Leona Lewis', bpm=116, lang='clean', channel='leonalewisVEVO',
      reason="Counting the nights until someone is home."),
 dict(id='wKhRnZZ0cJI', genre='lovers', title='The Christmas Song', artist='Nat King Cole', bpm=78, lang='clean', channel='NatKingColeVEVO',
      reason="Chestnuts, an open fire, and the warmest voice ever recorded."),
 dict(id='HTCFi4l3nkY', genre='lovers', title='Santa Baby', artist='Eartha Kitt', bpm=84, lang='clean', channel='EarthaKittVEVO',
      reason="Flirting with Father Christmas, from 1953. Flirty, no strong language."),
 dict(id='Rnil5LyK_B0', genre='lovers', title='Let It Snow! Let It Snow! Let It Snow!', artist='Dean Martin', bpm=134, lang='clean', channel='DeanMartinVEVO',
      reason="Nowhere to go, somebody to stay in with, and nobody minding the weather. Added in brief 18. NOT TRIED IN THE PLAYER (brief 18)."),
 dict(id='mN3rDTAdM2o', genre='lovers', title='Christmas Tree Farm', artist='Taylor Swift', bpm=134, lang='clean', channel='Taylor Swift',
      reason="A love song that goes home in its head to where she grew up. Added in brief 18. NOT TRIED IN THE PLAYER (brief 18)."),
 dict(id='WtdRv6GT9Zg', genre='lovers', title='The Power of Love', artist='Frankie Goes To Hollywood', bpm=66, lang='clean', channel='FGTHVEVO',
      reason="No Christmas in its words at all: its video made it a Christmas song. Added in brief 18. NOT TRIED IN THE PLAYER (brief 18)."),

 # ---------------------------------------------------------------- STRENGTH, drawn as The Cracker (keep going)
 dict(id='rDBfGrfUuug', genre='strength', title='Stop the Cavalry', artist='Jona Lewie', bpm=100, lang='clean', channel='JonaLewieVEVO',
      reason="A soldier who wishes he was at home for Christmas. A brass band keeps him going."),
 dict(id='YyPJZNQXSms', genre='strength', title='Hard Candy Christmas', artist='Dolly Parton', bpm=76, lang='clean', channel='Dolly Parton - Topic',
      reason="She will be fine and dandy. The keep-going song of the season. A Topic upload: a still picture."),
 dict(id='ujvLa6l4BhE', genre='strength', title='Someday at Christmas', artist='Stevie Wonder', bpm=92, lang='clean', channel='Stevie Wonder - Topic',
      reason="Hope for a world that is not here yet, sung as if it is on its way. A Topic upload."),
 dict(id='MHioIlbnS_A', genre='strength', title='Christmas Eve / Sarajevo 12/24', artist='Trans-Siberian Orchestra', bpm=120, lang='clean', channel='Trans-Siberian Orchestra',
      reason="No words. A cello played in a ruined city, turned up very loud."),
 dict(id='76WFkKp8Tjs', genre='strength', title="Santa Claus Is Comin' to Town", artist='Bruce Springsteen', bpm=140, lang='clean', channel='BruceSpringsteenVEVO',
      reason="A band having the time of its life, live in 1975. It opens with him talking to the band and the crowd."),
 dict(id='BxogPd1kPtA', genre='strength', title='Mistletoe and Wine', artist='Cliff Richard', bpm=122, lang='clean', channel='Cliff Richard',
      reason="A time for living, a time for believing. A religious song, and a very sturdy one."),
 dict(id='qJ_MGWio-vc', genre='strength', title='Little Drummer Boy', artist='Pentatonix', bpm=82, lang='clean', channel='Pentatonix',
      reason="Having nothing to bring, and bringing what you can do. Five voices, no instruments."),
 dict(id='EIfZXSXRsYI', genre='strength', title="Thank God It's Christmas", artist='Queen', bpm=112, lang='clean', channel='Queen Official',
      reason="It has been a long hard year, and here is the day off. The band's own animated video. Added in brief 18. NOT TRIED IN THE PLAYER (brief 18)."),
]

# Looked at and left out, with why. (title, artist, why)
LEFT_OUT = [
 ('Fairytale of New York', 'The Pogues with Kirsty MacColl', 'Strong language, and this theme has none. It belongs in a STRONG theme if Clive wants it.'),
 ('Happy Xmas (War Is Over)', 'John Lennon and Yoko Ono', 'One of its official videos shows very upsetting real war film, and nobody could watch to see whether this is the one. For Clive to watch: https://www.youtube.com/watch?v=yN4Uu0OlmTg (the johnlennon channel). If it is fine, it is a Strength song.'),
 ('December Will Be Magic Again', 'Kate Bush', 'No official upload was found, only fan channels.'),
 ('Winter Song', 'Sam Fender', 'A lovely song about people out in the cold, but its words use a name for Travellers that some find hurtful. For Clive: https://www.youtube.com/watch?v=96J8ws_zglM'),
 ("Do They Know It's Christmas?", 'Band Aid', 'The official video sits on a channel called Live Aid that the relay could not confirm, and some of its words have not aged kindly.'),
 ('If We Make It Through December', 'Merle Haggard', 'The same song as the Phoebe Bridgers one that is in. Spare: https://www.youtube.com/watch?v=LsUm_5jHhJ4'),
 ('Christmas (Baby, Please Come Home)', 'U2', 'The same song as the Darlene Love one that is in. Spare: https://www.youtube.com/watch?v=mmZBC92pgrE'),
]

# Checked and ready if a song above gets a no. (id, card, title, artist, channel)
SPARES = [
 ('QJ5DOWPGxwg', 'sun', "It's Beginning to Look a Lot Like Christmas (the audio; the video is in)", 'Michael Bublé', 'Michael Bublé'),
 ('cmm1gt_2SkQ', 'sun', "Mary's Boy Child / Oh My Lord", 'Boney M.', 'BoneyMVEVO'),
 ('DkXIJe8CaIc', 'sun', 'Sleigh Ride', 'The Ronettes', 'TheRonettesVEVO'),
 ('0Px8Xh1GJVE', 'sun', 'The 12 Days of Christmas', 'Straight No Chaser', 'Straight No Chaser - Topic'),
 ('ZYE7UJSA7k0', 'sun', 'Christmas Wrapping', 'The Waitresses', 'The Waitresses - Topic'),
 ('ifCWN5pJGIE', 'star', 'Mary, Did You Know?', 'Pentatonix', 'PentatonixVEVO'),
 ('LUjn3RpkcKY', 'lovers', 'Mistletoe', 'Justin Bieber', 'JustinBieberVEVO'),
 ('wOMhIdBTODM', 'lovers', 'Christmas Calling (Jolly Jones)', 'Norah Jones', 'norahjonesVEVO'),
]
