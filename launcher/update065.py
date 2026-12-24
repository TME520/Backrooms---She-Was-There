import base64,re
from pathlib import Path

def revise(html):
    sheet=Path(__file__).resolve().parents[1]/'assets'/'posters061-2.png'
    pos=html.index('kSheets061=')
    match=list(re.compile('data:image/png;base64,([A-Za-z0-9+/=]+)').finditer(html,pos))[1]
    return (html[:match.start(1)]+base64.b64encode(sheet.read_bytes()).decode()+html[match.end(1):]).replace('Cindy Wang','Cindy Huang').replace('0.6.4','0.6.5')
