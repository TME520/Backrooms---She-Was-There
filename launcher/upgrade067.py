import json
from pathlib import Path

def upgrade067(s):
    data=json.loads(Path(__file__).with_name('Emeyr-0.6.7.json').read_text(encoding='utf8'))
    assert data['version']=='0.6.7' and len(data['texts'])==115
    marker='const ferryman055='
    start=s.index(marker)+len(marker)
    npc,end=json.JSONDecoder().raw_decode(s,start)
    for path,value in data['texts'].items():
        assert isinstance(value,str) and value.strip()
        if path.startswith('ui.'):
            assert value in s,path
            continue
        parts=[int(k) if k.isdigit() else k for k in path.split('.')]
        obj=npc
        for part in parts[:-1]:
            obj=obj[part]
        assert isinstance(obj[parts[-1]],str)
        obj[parts[-1]]=value
    # Emeyr first mentions the friend in jugement, then names her in appel.
    question=next(t for t in npc['topics'] if t[1]=='appel')
    question[2]={'seen':'jugement','unseen':'appel'}
    npc['nodes']['jugement'][2]['choices'].append(question)
    next(t for t in npc['topics'] if t[1]=='cathy')[2]={'seen':'appel'}
    encoded=json.dumps(npc,ensure_ascii=False).replace('<',r'\u003c')
    return (s[:start]+encoded+s[end:]).replace('0.6.6','0.6.7')
