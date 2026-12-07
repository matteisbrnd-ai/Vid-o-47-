# Les sœurs — format allemand, Christmas. Classic trap « 4 filles, chacune a un frère → combien d'enfants ? » → 5 (one brother shared), pas 8.
EMO = {'ff': 'excite', 's1': 'complice', 's2': 'neutre', 's3': 'complice', 's4': 'amuse', 'q': 'question', 'c1': 'complice', 'c2': 'amuse',
       'sol1': 'choc', 'sol2': 'neutre', 'sol3': 'amuse', 'end': 'complice'}
SFX = 0.45
SFX_COMP = 3
SFX_DUCK = 0.7
SFX_BEAT = {'ff': 0.35}
MUSIC = 0.15
TEMPO_BEAT = {'ff': 1.3}
SKIP_EV = ['bam']
BEATS = [
  ('ff', "4 filles… et chaque fille a un frère. Combien d'enfants ?", "Quatre filles... et CHAQUE fille a un frère ! Combien d'enfants ?", 0.2),
  ('s1', "Le soir de Noël, 47 joue le Père Noël. Il doit apporter un cadeau à chaque enfant de tante Rosa.", "Le soir de Noël, Quarante-sept joue le Père Noël. Il doit apporter un cadeau à chaque enfant de tante Rosa.", 0.15),
  ('s2', "Il l'appelle : tu as combien d'enfants ? Elle répond : j'ai quatre filles… et chaque fille a un frère.", "Il l'appelle : tu as combien d'enfants ? Elle répond : j'ai quatre filles... et chaque fille a un frère.", 0.15),
  ('s3', "47 compte : quatre filles, quatre frères… huit cadeaux !", "Quarante-sept compte : quatre filles, quatre frères... huit cadeaux !", 0.2),
  ('s4', "Il casse sa tirelire et emballe huit paquets, avec une Ciao Energy sur chacun.", "Il casse sa tirelire et emballe huit paquets, avec une Ciao Energy sur chacun.", 0.3),
  ('q', "Combien d'enfants a tante Rosa ?", "Combien d'enfants a tante Rosa ?", 0.6),
  ('c1', "Écris ta réponse en commentaire avant la solution.", "Écris ta réponse en commentaire avant la solution.", 0.1),
  ('c2', "Une énigme par jour ici. Si c'est pas pour toi, abonne-toi pas : laisse la place aux autres.", "Une énigme par jour ici. Si c'est pas pour toi, abonne-toi pas : laisse la place aux autres.", 0.3),
  ('sol1', "La solution : cinq ! Pas huit.", "La solution : cinq ! Pas huit.", 0.15),
  ('sol2', "Les quatre filles ont le MÊME frère : un seul garçon.", "Les quatre filles ont le MÊME frère : un seul garçon.", 0.15),
  ('sol3', "Quatre filles plus un frère : cinq enfants. Trois cadeaux en trop… pour 47 !", "Quatre filles, plus un frère : cinq enfants. Trois cadeaux en trop... pour Quarante-sept !", 0.2),
  ('end', "T'avais trouvé ?", "T'avais trouvé ?", 1.2),
]
CUES = [('ff', '+0', 'ring'), ('s1', 'Noël', 'ding'), ('s2', 'appelle', 'ring'), ('s2', 'frère', 'pop'), ('s3', 'huit', 'cash'), ('s4', 'tirelire', 'glass'),
        ('s4', 'emballe', 'paper'), ('q', '+0', 'ding'), ('c1', '+0', 'paper'),
        ('sol1', 'solution', 'dingdong'), ('sol1', 'Pas', 'buzz'), ('sol2', 'MÊME', 'stamp'), ('sol3', 'cinq', 'pop'), ('sol3', 'trop', 'laugh'), ('end', '+0', 'ding')]
