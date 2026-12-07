# La course — format allemand. Classic trap « tu doubles le 2e, tu es à quelle place ? » → 2e (tu prends sa place), pas 1er.
EMO = {'ff': 'excite', 's1': 'tension', 's2': 'tension', 's3': 'excite', 's4': 'amuse', 'q': 'question', 'c1': 'complice', 'c2': 'amuse',
       'sol1': 'choc', 'sol2': 'neutre', 'sol3': 'amuse', 'end': 'complice'}
SFX = 0.45
SFX_COMP = 3
SFX_DUCK = 0.7
SFX_BEAT = {'ff': 0.35}
MUSIC = 0.15
TEMPO_BEAT = {'ff': 1.3}
SKIP_EV = ['bam']
BEATS = [
  ('ff', "Il double le 2e de la course. Il est à quelle place ?", "Il double le DEUXIÈME de la course ! Il est à quelle place ?", 0.2),
  ('s1', "Course de karts sur le toit d'un parking. À gagner : une console avec GTA 6.", "Course de karts sur le toit d'un parking. À gagner : une console avec Gé-Té-A six.", 0.15),
  ('s2', "Le Baron a parié que 47 ne finirait jamais premier. Dernier tour : 47 est juste derrière le deuxième, le kart bleu.", "Le Baron a parié que Quarante-sept ne finirait jamais premier. Dernier tour : Quarante-sept est juste derrière le deuxième, le kart bleu.", 0.15),
  ('s3', "Dernier virage… il le double !", "Dernier virage... il le double !", 0.2),
  ('s4', "47 lève les bras : je suis premier ! La console est à moi !", "Quarante-sept lève les bras : je suis premier ! La console est à moi !", 0.3),
  ('q', "Il est à quelle place, vraiment ?", "Il est à quelle place, vraiment ?", 0.6),
  ('c1', "Écris ta réponse en commentaire avant la solution.", "Écris ta réponse en commentaire avant la solution.", 0.1),
  ('c2', "Une énigme par jour ici. Si c'est pas pour toi, abonne-toi pas : laisse la place aux autres.", "Une énigme par jour ici. Si c'est pas pour toi, abonne-toi pas : laisse la place aux autres.", 0.3),
  ('sol1', "La solution : deuxième ! Pas premier.", "La solution : deuxième ! Pas premier.", 0.15),
  ('sol2', "Quand tu doubles le deuxième, tu prends SA place. Le premier est toujours devant.", "Quand tu doubles le deuxième, tu prends SA place. Le premier est toujours devant.", 0.15),
  ('sol3', "Et le premier, c'était le Baron. Il repart avec la console.", "Et le premier, c'était le Baron. Il repart avec la console.", 0.2),
  ('end', "T'avais trouvé ?", "T'avais trouvé ?", 1.2),
]
CUES = [('ff', '+0', 'engine'), ('s1', 'karts', 'engine'), ('s1', 'console', 'ding'), ('s2', 'parié', 'sting'), ('s2', 'Dernier', 'ticktock'), ('s3', 'double', 'whoosh'),
        ('s4', 'premier', 'laugh'), ('q', '+0', 'ding'), ('c1', '+0', 'paper'),
        ('sol1', 'solution', 'dingdong'), ('sol1', 'Pas', 'buzz'), ('sol2', 'place', 'pop'), ('sol3', 'Baron', 'sting'), ('sol3', 'console', 'cash'), ('end', '+0', 'ding')]
