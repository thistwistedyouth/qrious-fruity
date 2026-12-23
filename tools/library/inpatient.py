# The songs Ren and Chris Webby made together (relay 2, leg 4, brief 12). ren.py and webby.py both read this list, so a
# song that is in both themes has the same card, the same marks and the same words in each.
# None is in a jackpot pool: each theme's pool is that theme's own.
# (id, card, title, bpm, dark, channel, which themes, why)
BOTH = [
 ('IImkLCKxAcs', 'sun', 'Bad Company', 92, False, 'Ren', 'ren webby', "The two of them enjoying themselves. The shops mark it as having no strong words, but LISTEN FIRST."),
 ('7y4MUCCHFGY', 'star', 'Neurodivergent', 90, False, 'Ren', 'ren webby', "Picked by its title and because it is theirs: two people being plain about how their heads work. LISTEN FIRST."),
 ('A27AV1iHl_Q', 'moon', 'Silence', 84, True, 'Ren', 'ren webby', "Picked by its title for the quiet card. LISTEN FIRST."),
 ('ZU0yRhvoQj8', 'moon', 'Me and My Monster', 88, True, 'Ren', 'ren webby', "Picked by its title for the hard card. LISTEN FIRST."),
 ('6jPLEVrL4BI', 'strength', 'Down The Road', 94, False, 'Ren', 'ren webby', "Picked by its title: keep walking. LISTEN FIRST."),
 ('5syjIby9oAU', 'star', 'Mason Jar', 90, False, 'ForTheBurbs', 'webby', "On Chris Webby's own channel. LISTEN FIRST."),
 ('K9T6ASpDtVI', 'moon', 'Asylum', 92, True, 'Ren', 'webby', "The lyric video. A song about being on the inside of a hospital door. LISTEN FIRST."),
 ('ExIP3rlANp0', 'moon', 'Lunatic Lullaby', 86, True, 'Ren', 'webby', "Picked by its title for the small hours. LISTEN FIRST."),
 ('R_3cwR1P8U4', 'moon', 'Baggage', 88, True, 'ForTheBurbs', 'webby', "On Chris Webby's own channel, with Ren. The things people carry. LISTEN FIRST, and carefully: it may go somewhere hard."),
]
def picks(theme):
	return [dict(id=i, genre=g, title=t, artist='Ren and Chris Webby', bpm=b, lang='listen', dark=d, strong=True, channel=ch, reason=why)
	        for i, g, t, b, d, ch, where, why in BOTH if theme in where.split()]
