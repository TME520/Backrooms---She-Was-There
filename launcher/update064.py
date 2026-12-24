import re

def upgrade(source):
    source=source.replace('0.6.3','0.6.4')
    start=source.index('var diag214=(()=>{')
    end=source.index('var Rewards04=',start)
    source=source[:start]+source[end:]
    
    source=re.sub(r'const (?:save214|light214|tick214)=performance\.now\(\);','',source)
    source=source.replace(' const start=performance.now()\n const [s,a,e,t]=pending214.shift()', ' const [s,a,e,t]=pending214.shift()')
    
    source=re.sub(r'diag214\?\.(?:room|add)\([^)]*\);?', '', source)
    source=source.replace('diag214.frame();','')
    assert 'diag214' not in source
    return source
