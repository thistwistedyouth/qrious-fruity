# The Electric Six theme's picks (relay 2, leg 4, brief 12). build_theme.py reads this. The meanings of every field are at
# the top of christmas.py. To change a song or a message, change it here, then run:
#     python -I -X utf8 tools/library/build_theme.py electric-six
# None of these was in Clive's list, so all were found by web search and checked with YouTube's official oEmbed.
# The shops mark none of these as having strong words, but the relay cannot listen, so the ones most likely to be cheeky
# are marked STRONG to be safe. All of them play only after the advisory.
THEME = 'electric-six'
NAME = 'Electric Six'
JACKPOT = 'Danger, High Voltage Area'
SIGNED = 'The Department'
STRONG = True
TOTAL = (25, 40)
EACH = 5
POOL = (5, 8)

MESSAGES = {
 'sun': [
  "Dancing has been observed near live equipment. The Department has decided to join in.",
  "Your confidence is unreasonable. The Department has checked and it is within safe limits.",
  "The mirror ball has been serviced. It still only knows one trick. So do the best of us.",
 ],
 'star': [
  "The needle on this gauge is not broken. That is simply how much you can take in one go.",
  "A true thing said in a silly voice is still a true thing. The Department has filed both.",
  "Readings confirm that you were right to find it odd. It is odd. Carry on noticing.",
 ],
 'moon': [
  "A fuse blows to save the rest of the house. Sit down for a while. Nothing is wrong with you.",
  "The lights are out in this section. Someone with a torch and a flask is on the way.",
  "Even power stations have a night shift. The Department is on it, and glad you called in.",
 ],
 'lovers': [
  "Two parts, made separately, that light the whole room. The Department calls this good wiring.",
  "Warning: attraction may be mutual. The Department recommends standing slightly closer.",
  "Love is mostly a decent connection and nobody tripping over the lead.",
 ],
 'strength': [
  "This pylon has stood in a field in all weathers and still hums. So, on inspection, do you.",
  "You carry a great deal over long distances. The Department would like you to rest a cable.",
  "Power restored. It was in you, behind a panel, next to the spare bulbs.",
 ],
}

T = 'Electric Six - Topic'
def new(id, genre, title, bpm, reason, channel=T, **more):
	return dict(id=id, genre=genre, title=title, artist='Electric Six', bpm=bpm, lang=more.pop('lang', 'listen'), channel=channel, reason=reason, **more)

PICKS = [
 # ---------------------------------------------------------------- THE SUN, drawn as The Mirror Ball
 new('hvV7Jo7u9Lo', 'sun', 'Danger! High Voltage', 126, "The one everybody knows, and the reason for the jackpot's name.", jackpot=True),
 new('BRrfnvGQG1I', 'sun', 'Dance Commander', 134, "Orders to dance, from a man with no rank at all.", channel='Beggars Banquet Records', jackpot=True),
 new('J9ul4qLj0kQ', 'sun', 'Synthesizer', 128, "A warm and slightly mad love letter to a keyboard.", jackpot=True),
 new('-ytafpZIY54', 'sun', 'Improper Dancing', 128, "Dancing in the wrong place, on purpose. LISTEN FIRST.", strong=True, jackpot=True),
 new('IslF_EyhMzg', 'sun', 'Gay Bar', 142, "The other one everybody knows: short, loud and pleased to be there. LISTEN FIRST, and watch it: very cheeky.", channel='Beggars Banquet Records', strong=True, jackpot=True),
 new('0FWbmPcNfqE', 'sun', 'Dance Epidemic', 124, "It is catching.", jackpot=True),
 new('8d1ieJaAYlM', 'sun', 'Down At McDonaldz', 120, "A night out that ends under strip lights. LISTEN FIRST.", strong=True),
 new('c2q1JjI2kmw', 'sun', 'Rip It', 130, "Loud and short."),
 # ---------------------------------------------------------------- THE STAR, drawn as The Gauge
 new('IsJOsxmm4uU', 'star', "That's Entertainment", 120, "Their version of the song by The Jam: ordinary life, looked at hard."),
 new('3_2rhSSyRZ8', 'star', 'Lenny Kravitz', 120, "Named after somebody else entirely. LISTEN FIRST.", strong=True),
 new('O_Z_1bUOxZA', 'star', 'Units of Time', 118, "Picked by its title.", channel='Metropolis Records'),
 new('rgraDDDOzB0', 'star', 'Dark Politics', 120, "New in brief 17, for a refused song. Picked by its title. LISTEN FIRST.", strong=True),
 new('A3JAeVqy6Es', 'star', 'Turquoise', 120, "New in brief 17, for a refused song. Picked by its title: true colours. LISTEN FIRST.", strong=True),
 # ---------------------------------------------------------------- THE MOON, drawn as The Blown Fuse (always Dark)
 new('RdvfCiXhtyY', 'moon', 'Jimmy Carter (Fall of Saigon Sessions, 2002)', 84, "A slow, sad one. They can do that too. An earlier recording: YouTube refuses the album one here.", dark=True),
 new('g4L2pnWNXYs', 'moon', 'Nuclear War (On the Dance Floor)', 132, "The end of the world, with a beat. Funny on top and worried underneath.", dark=True),
 new('BKSVKeQe2v8', 'moon', 'The Band In Hell', 126, "Picked by its title. LISTEN FIRST.", dark=True, strong=True),
 new('Eqbc8AhxfzQ', 'moon', 'Bride of the Devil', 128, "Picked by its title. LISTEN FIRST.", dark=True, strong=True),
 new('2BSewli894U', 'moon', 'Night Vision', 116, "Picked by its title, for seeing in the dark.", dark=True),
 # ---------------------------------------------------------------- THE LOVERS, drawn as The Plug and Socket
 new('igZ3O80oU8E', 'lovers', 'Electric Demons In Love', 130, "Exactly what it says."),
 new('6wBifjP1qZ8', 'lovers', 'Dark Angel', 120, "Picked by its title."),
 new('4SFns-6_e_Q', 'lovers', 'Yah Mo B There', 110, "Their version of the James Ingram and Michael McDonald promise to turn up.", channel='Cleopatra Records'),
 new('NNzQg1z0kuw', 'lovers', "I'll Be In Touch", 118, "Picked by its title."),
 new('Mu0zBBblOZs', 'lovers', 'Remote Control (Me)', 122, "A spare that came in for a refused song (brief 17). Picked by its title. LISTEN FIRST.", strong=True),
 # ---------------------------------------------------------------- STRENGTH, drawn as The Pylon
 new('m3zPlvT6unM', 'strength', "There's Something Very Wrong With Us, So Let's Go Out Tonight", 128, "The whole Department in one title.", channel='Metropolis Records', jackpot=True),
 new('KZKZzx7jpEw', 'strength', 'Skyrocketing', 126, "Up, and quickly."),
 new('MUrBM8Fd46s', 'strength', 'The Wheel Finds a Way', 118, "Picked by its title: it gets there."),
 new('fnKy2Ay-OQE', 'strength', 'Born to Be Ridiculed', 124, "Then do it anyway."),
 new('GtcNmghL0b0', 'strength', 'Showtime', 128, "Picked by its title."),
 new('8UsM8l7haFY', 'strength', 'Strutter', 126, "Their version of the KISS song about walking in like you mean it."),
]

LEFT_OUT = [
 ('I Buy the Drugs', 'Electric Six', 'Drugs in the title. For your yes. https://www.youtube.com/watch?v=olKXXF6iw2s'),
 ('Gay Bar (Re-Recorded)', 'Electric Six', 'The original is in.'),
 ('Dance Epidemic', 'Electric Six', 'This upload only; another official one is in. YouTube says it exists but refuses to play it on any other site (error 150, tried 23 Dec 2026). https://www.youtube.com/watch?v=7hP9xlxbN0Y'),
 ('Down At McDonnelzzz', 'Electric Six', 'This upload only; another official one is in. YouTube says it exists but refuses to play it on any other site (error 150, tried 23 Dec 2026). https://www.youtube.com/watch?v=GpNzG4fmWfU'),
 ('Future Is in the Future', 'Electric Six', 'YouTube says it exists but refuses to play it on any other site (error 150, tried 23 Dec 2026). https://www.youtube.com/watch?v=ZgFyPv5u9C0'),
 ('We Use the Same Products', 'Electric Six', 'YouTube says it exists but refuses to play it on any other site (error 150, tried 23 Dec 2026). https://www.youtube.com/watch?v=JakVze7QXPE'),
 ('Jimmy Carter', 'Electric Six', 'The album recording only; an earlier one is in. YouTube says it exists but refuses to play it on any other site (error 150, tried 23 Dec 2026). https://www.youtube.com/watch?v=duTHJieiuoQ'),
 ('Heartbeats and Brainwaves', 'Electric Six', 'YouTube says it exists but refuses to play it on any other site (error 150, tried 23 Dec 2026). https://www.youtube.com/watch?v=c8nfYj3Cy0E'),
 ('The Rubberband Man', 'Electric Six', 'YouTube says it exists but refuses to play it on any other site (error 150, tried 23 Dec 2026). https://www.youtube.com/watch?v=HHjNS7xnDL8'),
 ('Egyptian Cowboy (a spare)', 'Electric Six', 'YouTube says it exists but refuses to play it on any other site (error 150, tried 23 Dec 2026). https://www.youtube.com/watch?v=Ue5-YtLqpcw'),
 ('Body Shot (a spare)', 'Electric Six', 'YouTube says it exists but refuses to play it on any other site (error 150, tried 23 Dec 2026). https://www.youtube.com/watch?v=rpHYruJ88bY'),
]
SPARES = [
 ('IOjUis0r-YQ', 'moon', 'Nightwaves', 'Electric Six', T),
 ('4CKJvA4stSo', 'moon', 'Dr. K', 'Electric Six', T),
 ('lnFMRHASUaY', 'sun', "Randy's Hot Tonight", 'Electric Six', T),
 ('QW2JWhO3x9U', 'sun', 'Rubber Rocket', 'Electric Six', T),
 ('9RXiRNh6-q8', 'moon', 'The Browning of Her Bones', 'Electric Six', T),
]
