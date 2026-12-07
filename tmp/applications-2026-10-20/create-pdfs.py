import json,re,html,os
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,PageBreak,KeepTogether
base=Path(r'C:/repo/career'); data=json.loads((base/'tmp/applications-2026-10-20/pdf-data.json').read_text(encoding='utf-8'))
out=base/'output/pdf/applications-2026-10-20';out.mkdir(parents=True,exist_ok=True)
pdfmetrics.registerFont(TTFont('KR',r'C:/Windows/Fonts/malgun.ttf'))
pdfmetrics.registerFont(TTFont('KRB',r'C:/Windows/Fonts/malgunbd.ttf'))
styles={
'body':ParagraphStyle('body',fontName='KR',fontSize=9.5,leading=15,spaceAfter=6,wordWrap='CJK'),
'bullet':ParagraphStyle('bullet',fontName='KR',fontSize=9.2,leading=14.5,spaceAfter=5,leftIndent=10,firstLineIndent=-8,wordWrap='CJK'),
'h1':ParagraphStyle('h1',fontName='KRB',fontSize=22,leading=29,spaceAfter=13,keepWithNext=True,wordWrap='CJK'),
'h2':ParagraphStyle('h2',fontName='KRB',fontSize=14,leading=21,spaceBefore=16,spaceAfter=9,keepWithNext=True,wordWrap='CJK',textColor=HexColor('#17395c')),
'h3':ParagraphStyle('h3',fontName='KRB',fontSize=11,leading=17,spaceBefore=11,spaceAfter=6,keepWithNext=True,wordWrap='CJK'),
'meta':ParagraphStyle('meta',keepWithNext=True,fontName='KR',fontSize=8.5,leading=13,spaceAfter=7,textColor=HexColor('#536171'),wordWrap='CJK')}
def esc(t): return html.escape(t).replace('&amp;','&amp;')
def plain(t):
 t=re.sub(r'\*\*(.*?)\*\*',r'\1',t)
 return re.sub(r'\[([^]]+)\]\(([^)]+)\)',r'\1: \2',t)
def p(t,style='body'):return Paragraph(esc(plain(t)),styles[style])
def footer(c,d):
 c.saveState();c.setFont('KR',8);c.setFillColor(HexColor('#677589'));c.drawString(42,25,'김찬태 | Frontend Engineer');c.drawRightString(A4[0]-42,25,str(d.page));c.restoreState()
def build(file,story):
 SimpleDocTemplate(str(out/file),pagesize=A4,rightMargin=42,leftMargin=42,topMargin=38,bottomMargin=42,title=file.stem,author='김찬태').build(story,onFirstPage=footer,onLaterPages=footer)
for employer,intro in data['intros'].items():
 story=[p('김찬태','h1'),p('시니어 프론트엔드 개발자 | '+employer,'h3'),p('010-9566-7069, nkdevil@naver.com','meta'),p('포트폴리오: https://city-kim.github.io/career','meta'),p('GitHub: https://github.com/city-kim','meta'),p('소개','h2'),p(intro)]
 text='## 경력'+data['resume'].split('## 경력',1)[1]
 for line in text.splitlines():
  line=line.strip()
  if not line:continue
  if line.startswith('#### '):story.append(p(line[5:],'h3'))
  elif line.startswith('### '):story.append(p(line[4:],'h2'))
  elif line.startswith('## '):story.append(p(line[3:],'h2'))
  elif line.startswith('- '):story.append(p(line,'bullet'))
  elif line.startswith('주요 기술:'):story.append(p(line,'meta'))
  elif line.startswith('**'):story.append(p(line,'h3'))
  else:story.append(p(line))
 build(Path('김찬태_'+employer+'_이력서_경력기술서.pdf'),story)
story=[]
for i,project in enumerate(data['projects']):
 if i:story.append(PageBreak())
 story += [p('김찬태 | 프로젝트 포트폴리오','meta'),p(project['title'],'h1'),p(project['company']+' | '+project['period'],'meta'),p(project['summary'])]
 story.append(p('프로젝트와 담당 범위','h2'))
 for covered in project['coverage']:story.append(p(covered['name']+' | '+covered['period'],'bullet'))
 for scope in project.get('scope',[]):story.append(p('- '+scope,'bullet'))
 for study in project['detail'].get('caseStudies',[]):
  story.append(p(study['title'],'h3'))
  for key,label in [('problem','문제'),('decision','선택과 이유'),('result','결과와 검증')]:story.append(p(label+': '+study[key]))
 if not project['detail'].get('caseStudies'):
  for work in project['detail'].get('work',[]):story.extend([p(work['title'],'h3'),p(work['description'])])
 story.append(p('주요 기술: '+', '.join(project.get('tags') or project['detail'].get('architecture',[])),'meta'))
 story.append(p('구현 화면과 전체 내용: https://city-kim.github.io/career','meta'))
build(Path('김찬태_프로젝트_포트폴리오.pdf'),story)
import subprocess
poppler=Path(r'C:/Users/김찬태/.cache/codex-runtimes/codex-primary-runtime/dependencies/native/poppler')
renderer=next(poppler.rglob('pdftoppm.exe'))
from pypdf import PdfReader
for file in out.glob('*.pdf'):
 dest=base/'tmp/applications-2026-10-20'/file.stem;dest.mkdir(exist_ok=True)
 subprocess.run([str(renderer),'-scale-to','1100','-png',str(file),str(dest/'page')],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
 print(file.name,len(PdfReader(file).pages),'pages')
