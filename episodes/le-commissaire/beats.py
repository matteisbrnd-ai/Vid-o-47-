# Le commissaire — format allemand, lateral classic (« le chirurgien… c'est mon fils » → sa mère). Answer: sa mère (le commissaire est une femme).
# Rule 7a: the commissaire is only a silhouette behind frosted glass until the solution (no misleading drawing).
EMO = {'ff': 'excite', 's1': 'tension', 's2': 'choc', 's3': 'mystere', 's4': 'tension', 'q': 'question', 'c1': 'complice', 'c2': 'amuse',
       'sol1': 'choc', 'sol2': 'neutre', 'sol3': 'amuse', 'end': 'complice'}
SFX = 0.45
SFX_COMP = 3
SFX_DUCK = 0.7
SFX_BEAT = {'ff': 0.35}
MUSIC = 0.15
TEMPO_BEAT = {'ff': 1.3}
SKIP_EV = ['bam']
BEATS = [
  ('ff', "« C'est mon fils », dit le commissaire. Mais son père est en prison. Qui est-ce ?", "« C'est mon fils ! » dit le commissaire. Mais le père de Quarante-sept est en PRISON ! Qui est-ce ?", 0.2),
  ('s1', "Pris la main dans le sac au musée, 47 est emmené au commissariat.", "Pris la main dans le sac au musée, Quarante-sept est emmené au commissariat.", 0.15),
  ('s2', "Derrière la porte, le commissaire le voit et s'arrête net : je ne peux pas m'occuper de lui. C'est mon fils.", "Derrière la porte, le commissaire le voit et s'arrête net : je ne peux pas m'occuper de lui. C'est mon fils.", 0.2),
  ('s3', "Pourtant, le père de 47 est en prison depuis dix ans. Et 47 n'a jamais eu d'autre père.", "Pourtant, le père de Quarante-sept est en prison depuis dix ans. Et Quarante-sept n'a jamais eu d'autre père.", 0.15),
  ('s4', "L'inspecteur ne comprend rien. Et le commissaire ne ment pas.", "L'inspecteur ne comprend rien. Et le commissaire ne ment pas.", 0.3),
  ('q', "Qui est le commissaire ?", "Qui est le commissaire ?", 0.6),
  ('c1', "Écris ta réponse en commentaire avant la solution.", "Écris ta réponse en commentaire avant la solution.", 0.1),
  ('c2', "Une énigme par jour ici. Si c'est pas pour toi, abonne-toi pas : laisse la place aux autres.", "Une énigme par jour ici. Si c'est pas pour toi, abonne-toi pas : laisse la place aux autres.", 0.3),
  ('sol1', "La solution : c'est sa MÈRE !", "La solution : c'est sa MÈRE !", 0.15),
  ('sol2', "Le commissaire est une femme. C'est ton cerveau qui a imaginé un homme.", "Le commissaire est une femme. C'est ton cerveau qui a imaginé un homme.", 0.15),
  ('sol3', "Maman commissaire, fils voleur… le repas de Noël va être tendu.", "Maman commissaire, fils voleur... le repas de Noël va être tendu.", 0.2),
  ('end', "T'avais trouvé ?", "T'avais trouvé ?", 1.2),
]
CUES = [('ff', '+0', 'sting'), ('s1', 'sac', 'cuffs'), ('s1', 'commissariat', 'steps'), ('s2', 'porte', 'knock'), ('s2', 'fils', 'sting'), ('s3', 'prison', 'chain'),
        ('s4', 'ment', 'buzz'), ('q', '+0', 'ding'), ('c1', '+0', 'paper'),
        ('sol1', 'solution', 'dingdong'), ('sol1', 'MÈRE', 'stamp'), ('sol2', 'femme', 'pop'), ('sol3', 'tendu', 'laugh'), ('end', '+0', 'ding')]
