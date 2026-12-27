"""Spots that differ only by the other seats' calls and folds: does the
answer change, or only the raise size?

    cargo run --release -p solver --example spot_count -- --load <game>.gtop \
        --out <folder> --dump-spots spots.jsonl
    python3 compare_callers.py spots.jsonl [kind ...]

Within each family (same seat, same raises, same own actions) the commonest
spot's main action per hand is carried to the others and graded there as
PRACTICE grades: a mistake when the solve takes it under 5% of the time with
that hand and it gives up 0.05 bb or more. Hands count when 5% or more of
their combos reach both spots. Kinds named on the command line are listed.
"""
import json, sys, collections
spots=[json.loads(l) for l in open(sys.argv[1])]
fam=collections.defaultdict(list)
for s in spots: fam[s['callers_key']].append(s)
K=lambda s,a: {'check':'call'}.get(s['actions'][a]['kind'],s['actions'][a]['kind'])
def kinds(s):
    o={}
    for i in range(len(s['actions'])): o.setdefault(K(s,i),i)
    return o
def main(s,h): return max(range(len(s['actions'])),key=lambda a:s['does'][a][h])
def shape(s):
    # how many other seats called at each raise level (limps are level 0)
    lv=0; out=[0]
    for st in s['pre']:
        if st['kind'] in('raise','jam','allin','bet'): lv+=1; out.append(0)
        elif st['kind']=='call' and st['seat']!=s['seat']: out[lv]+=1
    return tuple(out)
def cmp(b,v):
    kv=kinds(v); n=w=big=mainc=0; worst=[]
    for h in range(169):
        if b['held'][h]<0.05 or v['held'][h]<0.05: continue
        n+=1; kb=K(b,main(b,h)); kk=K(v,main(v,h))
        if kb!=kk: mainc+=1
        if kb not in kv: w+=1; continue
        a=kv[kb]
        if v['does'][a][h]>=0.05: continue
        ws=[x[h] for x in v['worth'] if x[h] is not None]; x=v['worth'][a][h]
        if x is None: w+=1; continue
        loss=max(ws)-x
        if loss>=0.05:
            w+=1; big+= loss>=1; worst.append((round(loss,2),b['hands'][h],kb+'->'+kk))
    return n,w,big,mainc,sorted(worst,reverse=True)
tab=collections.defaultdict(lambda:[0,0,0,0,0,0])  # comps, hands, wrong, big, clean(<=2 wrong), zero
ex=[]
for key,ms in fam.items():
    if len(ms)<2: continue
    groups=collections.defaultdict(list)
    for s in ms: groups[shape(s)].append(s)
    heads=[]
    for sh,g in groups.items():
        g.sort(key=lambda s:-s['chance']); heads.append(g[0])
        for v in g[1:]:
            n,w,big,mc,worst=cmp(g[0],v)
            for k in((g[0]['kind'],'same number of callers'),('all','same number of callers')):
                t=tab[k]; t[0]+=1;t[1]+=n;t[2]+=w;t[3]+=big;t[4]+= w<=2; t[5]+= w==0
            ex.append(('same',g[0],v,n,w,worst))
    heads.sort(key=lambda s:-s['chance'])
    for v in heads[1:]:
        n,w,big,mc,worst=cmp(heads[0],v)
        for k in((heads[0]['kind'],'different number of callers'),('all','different number of callers')):
            t=tab[k]; t[0]+=1;t[1]+=n;t[2]+=w;t[3]+=big;t[4]+= w<=2; t[5]+= w==0
        ex.append(('diff',heads[0],v,n,w,worst))
print('kind | what differs | comparisons | hands | base answer a mistake | 1bb+ | comparisons with at most 2 such hands | with none')
for (k,d),t in sorted(tab.items()):
    print(f"{k} | {d} | {t[0]} | {t[1]} | {t[2]} ({100*t[2]/max(1,t[1]):.1f}%) | {t[3]} | {t[4]} | {t[5]}")
def rng(s): return ', '.join(f"{a['kind']} {a['to']}: {100*f:.1f}%" for a,f in zip(s['actions'],s['freqs']))
for kind in sys.argv[2:]:
    print('\n=====',kind)
    for d,b,v,n,w,worst in sorted([e for e in ex if e[1]['kind']==kind],key=lambda e:-e[1]['chance']*e[2]['chance'])[:10]:
        print(f"[{d}] {b['seat']} after [{b['line']}] (1 in {1/b['chance']:.0f}) vs after [{v['line']}] (1 in {1/v['chance']:.0f})")
        print('    ',rng(b)); print('    ',rng(v)); print(f'     {w} of {n} hands; worst:',worst[:7])
