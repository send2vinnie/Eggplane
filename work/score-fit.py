"""Score the change in 3D part extents against the prior report's size ratios.

Usage: python work/score-fit.py < measurements.jsonl > dimensions.csv
This is a directional check on the fitted dimensions, not an image-overlap test.
"""
import csv,sys,json
from kit_measurements import cards, families, names, rows
writer=csv.writer(sys.stdout,lineterminator="\n")
writer.writerow(['Family','View','Part','Axis','Reference views','Kit / original ratio','Original extent','Revised extent','Estimated target','Prior absolute error %','Revised absolute error %'])
seen=set()
changes=[]
for line in sys.stdin:
 item=json.loads(line)
 a,b=item['results']
 i=item['family']
 assert a['dims']!=b['dims'],item['id']
 if b['contacts'] and max(abs(t+1.36) for t in b['contacts'])>.005:
  print(item['id'],'check contacts',b['contacts'],file=sys.stderr)
 if i in seen or i not in families:continue
 seen.add(i)
 card=cards[families.index(i)]
 for c in rows(card):
  tag=names[c[0]]
  if tag not in a['dims'] or tag not in b['dims']:continue
  for j in [0,1]:
   if c[5+j]=='–' or (j and tag in ['wing','htail']):continue
   axis=['length','height'][j]
   x,y=a['dims'][tag][j],b['dims'][tag][j]
   if x<.02:continue
   t=x*float(c[5+j])
   if t<=0:continue
   e=abs(x/t-1)*100
   f=abs(y/t-1)*100
   writer.writerow([i,item['id'],tag,axis,c[1],c[5+j],*[round(z,5) for z in (x,y,t,e,f)]])
   changes.append((e,f))
if changes:
 print(len(changes),'axes, improved',sum(e-f>.05 for e,f in changes),'worse',sum(f-e>.05 for e,f in changes),'mean errors',*[round(sum(a)/len(a),2) for a in zip(*changes)],file=sys.stderr)
