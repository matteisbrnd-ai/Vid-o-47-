# Le faux billet — format allemand. Classic « shoe shop & fake 100 € note » debate riddle (answers 100 / 130 / 170 / 200 in comments).
# Answer: 100 € (70 € change + shoes worth 30 € went to the Baron; with 47 it's even: got 100, gave 100).
EMO = {'ff': 'excite', 's1': 'mystere', 's2': 'neutre', 's3': 'neutre', 's4': 'choc', 'q': 'question', 'c1': 'complice', 'c2': 'amuse',
       'sol1': 'choc', 'sol2': 'neutre', 'sol3': 'complice', 'end': 'complice'}
SFX = 0.45
SFX_COMP = 3
SFX_DUCK = 0.7
SFX_BEAT = {'ff': 0.35}
MUSIC = 0.15
TEMPO_BEAT = {'ff': 1.3}
SKIP_EV = ['bam']
BEATS = [
  ('ff', "Un faux billet de 100 € pour des baskets à 30 €. Combien le vendeur a perdu ?", "Un FAUX billet de cent euros pour des baskets à trente ! Combien le vendeur a perdu ?", 0.2),
  ('s1', "Le Baron entre chez Momo, le vendeur de baskets. Il prend une paire à 30 € et paie avec un billet de 100.", "Le Baron entre chez Momo, le vendeur de baskets. Il prend une paire à trente euros et paie avec un billet de cent.", 0.15),
  ('s2', "Momo n'a pas de monnaie. Il court chez 47, au Tasty Crousty d'à côté, qui lui fait la monnaie.", "Momo n'a pas de monnaie. Il court chez Quarante-sept, au Tasty Crousty d'à côté, qui lui fait la monnaie.", 0.15),
  ('s3', "Momo rend 70 € au Baron, qui part avec les baskets.", "Momo rend soixante-dix euros au Baron, qui part avec les baskets.", 0.15),
  ('s4', "Une heure plus tard, 47 revient : le billet est FAUX ! Momo doit lui rendre 100 €.", "Une heure plus tard, Quarante-sept revient : le billet est FAUX ! Momo doit lui rendre cent euros.", 0.3),
  ('q', "Combien Momo a perdu, en tout ?", "Combien Momo a perdu, en tout ?", 0.6),
  ('c1', "Écris ta réponse en commentaire avant la solution.", "Écris ta réponse en commentaire avant la solution.", 0.1),
  ('c2', "Une énigme par jour ici. Si c'est pas pour toi, abonne-toi pas : laisse la place aux autres.", "Une énigme par jour ici. Si c'est pas pour toi, abonne-toi pas : laisse la place aux autres.", 0.3),
  ('sol1', "La solution : 100 € ! Pas 170, pas 200.", "La solution : cent euros ! Pas cent soixante-dix, pas deux cents.", 0.15),
  ('sol2', "Avec 47, c'est zéro : il a reçu 100 €, il a rendu 100 €.", "Avec Quarante-sept, c'est zéro : il a reçu cent euros, il a rendu cent euros.", 0.15),
  ('sol3', "La perte, c'est ce que le Baron a emporté : 70 € plus les baskets à 30. Total : 100.", "La perte, c'est ce que le Baron a emporté : soixante-dix euros, plus les baskets à trente. Total : cent.", 0.2),
  ('end', "T'avais trouvé ?", "T'avais trouvé ?", 1.2),
]
CUES = [('ff', '+0', 'cash'), ('s1', 'Baron', 'sting'), ('s1', 'cent', 'cash'), ('s2', 'court', 'run'), ('s2', 'monnaie', 'coin'), ('s3', 'soixante', 'coin'),
        ('s4', 'FAUX', 'buzz'), ('s4', 'rendre', 'cash'), ('q', '+0', 'ding'), ('c1', '+0', 'paper'),
        ('sol1', 'solution', 'dingdong'), ('sol1', 'Pas', 'buzz'), ('sol2', 'zéro', 'pop'), ('sol3', 'Total', 'stamp'), ('end', '+0', 'ding')]
