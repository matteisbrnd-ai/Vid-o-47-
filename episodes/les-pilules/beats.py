# Les pilules — format allemand. Classic trap: 3 pills, one every half hour → the last one 1 h after the first (not 1 h 30).
# Answer: 23 h (22 h, 22 h 30, 23 h) → 47 had 15 min before the new guard (23 h 15).
EMO = {'ff': 'excite', 's1': 'mystere', 's2': 'complice', 's3': 'tension', 's4': 'choc', 'q': 'question', 'c1': 'complice', 'c2': 'amuse',
       'sol1': 'choc', 'sol2': 'neutre', 'sol3': 'amuse', 'end': 'complice'}
SFX = 0.45
SFX_COMP = 3
SFX_DUCK = 0.7
SFX_BEAT = {'ff': 0.35}
MUSIC = 0.15
TEMPO_BEAT = {'ff': 1.3}
SKIP_EV = ['bam']
BEATS = [
  ('ff', "3 pilules, une toutes les demi-heures. La 1re à 22 h… la dernière ?", "Trois pilules, une toutes les DEMI-HEURES ! La première à vingt-deux heures... la dernière ?", 0.2),
  ('s1', "47 est en cellule. Ce soir, le gardien est malade : le médecin laisse au gardien trois pilules.", "Quarante-sept est en cellule. Ce soir, le gardien est malade : le médecin laisse au gardien trois pilules.", 0.15),
  ('s2', "Une toutes les demi-heures. Après la dernière, il dort comme un bébé.", "Une toutes les demi-heures. Après la dernière, il dort comme un bébé.", 0.15),
  ('s3', "Le gardien prend la première à 22 h. Mais à 23 h 15, un nouveau gardien arrive.", "Le gardien prend la première à vingt-deux heures. Mais à vingt-trois heures quinze, un nouveau gardien arrive.", 0.2),
  ('s4', "47 calcule : trois pilules, une heure et demie… 23 h 30. Trop tard ! Il abandonne.", "Quarante-sept calcule : trois pilules, une heure et demie... vingt-trois heures trente. Trop tard ! Il abandonne.", 0.3),
  ('q', "À quelle heure le gardien prend la dernière ?", "À quelle heure le gardien prend la dernière ?", 0.6),
  ('c1', "Écris ta réponse en commentaire avant la solution.", "Écris ta réponse en commentaire avant la solution.", 0.1),
  ('c2', "Une énigme par jour ici. Si c'est pas pour toi, abonne-toi pas : laisse la place aux autres.", "Une énigme par jour ici. Si c'est pas pour toi, abonne-toi pas : laisse la place aux autres.", 0.3),
  ('sol1', "La solution : 23 h ! Pas 23 h 30.", "La solution : vingt-trois heures ! Pas vingt-trois heures trente.", 0.15),
  ('sol2', "22 h, 22 h 30, 23 h : trois pilules… mais seulement deux attentes.", "Vingt-deux heures, vingt-deux heures trente, vingt-trois heures : trois pilules... mais seulement deux attentes.", 0.15),
  ('sol3', "47 avait un quart d'heure pour filer… et il est resté au lit.", "Quarante-sept avait un quart d'heure pour filer... et il est resté au lit.", 0.2),
  ('end', "T'avais trouvé ?", "T'avais trouvé ?", 1.2),
]
CUES = [('ff', '+0', 'ticktock'), ('s1', 'cellule', 'chain'), ('s1', 'pilules', 'rattle'), ('s2', 'bébé', 'pop'), ('s3', 'première', 'clink'), ('s3', 'nouveau', 'steps'),
        ('s4', 'Trop', 'buzz'), ('q', '+0', 'ding'), ('c1', '+0', 'paper'),
        ('sol1', 'solution', 'dingdong'), ('sol1', 'Pas', 'buzz'), ('sol2', 'trois', 'pop'), ('sol2', 'deux', 'stamp'), ('sol3', 'lit', 'laugh'), ('end', '+0', 'ding')]
