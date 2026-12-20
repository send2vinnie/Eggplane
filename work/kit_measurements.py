"""Read the reference sizes archived with this revision of the photo study."""
import re
from pathlib import Path

root=Path(__file__).resolve().parents[1]
cards=re.sub("data:image/[^']+","",(root/'part-comparison.html').read_text()).split('<h2>')[2:]
families=[1,2,15,16,17,18,21,24,3,4,5,6,7,8,9,10,11,12,13,14,19,20,22,25,26,27,28,60503,60504,60507,64702,65789,65791,65796,65825,65847,65863,65872,65876,65899]
names={'Wing':'wing','Fin':'fin','Tail wing':'htail','Canopy':'canopy','Air intake':'intake','Engine pod':'engine','Exhaust nozzle':'nozzle'}
assert len(cards)==len(families)

# Guard against a reordered report assigning dimensions to a different kit.
expected = "TH1 SP358 TH15 TH16 SP350 TH18 SP351_2 TH24 60514 TH4 60512 TH6 TH7 SP383 SP382 TH10 SP397 TH12 60513_1b TH14 TH19 TH20 SP405 60506 TH26_1 60513 TH28 60503 60504 60507_2 CW04 65789 65791_2 65796 65825 65847_1 65863 65872 65876b 65899".split()
for kit,card in zip(expected,cards):
    assert '<figcaption>'+kit+' before' in card, kit

def rows(card):
    for row in card.split('<details')[0].split('<tr>')[2:]:
        cells=[re.sub('<[^>]+>','',v).split('→')[-1].strip().rstrip('%×')
               for v in re.findall('<td>(.*?)</td>',row)]
        if len(cells)==7:
            yield cells
