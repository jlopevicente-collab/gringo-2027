const base = "https://jlopevicente-collab.github.io/gringo-2027/";
const now = new Date(), start = new Date(2027,0,1), waiting = now < start, month = now.getMonth(), year = now.getFullYear();
const months = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const w = new ListWidget(); w.backgroundColor = new Color("#FFF8ED"); w.setPadding(12,12,12,12); w.url=base;
const brown = new Color("#654632"), fm=FileManager.local();
function text(stack,value,size,bold=false){const t=stack.addText(value);t.font=bold?Font.boldSystemFont(size):Font.systemFont(size);t.textColor=brown;t.centerAlignText();return t;}
const number=waiting?13:month+1, path=fm.joinPath(fm.documentsDirectory(),"gringo-"+number+".webp");
try {const image=await new Request(base+"img/"+number+".webp").loadImage();fm.writeImage(path,image);}catch(e){}
if(fm.fileExists(path)){const row=w.addStack();row.addSpacer();const pic=row.addImage(fm.readImage(path));pic.imageSize=new Size(240,130);pic.cornerRadius=12;pic.applyFittingContentMode();row.addSpacer();}
w.addSpacer(8);
if(waiting){text(w,"Esperando el 2027",20,true);w.addSpacer(10);const today=new Date(year,month,now.getDate());const days=Math.round((start-today)/86400000);text(w,"Faltan "+days+" días",17,true);w.addSpacer(8);text(w,"Un nuevo año, nuevas huellitas",11);}else{
text(w,months[month]+" "+year,20,true);w.addSpacer(6);const first=(new Date(year,month,1).getDay()+6)%7,total=new Date(year,month+1,0).getDate();const header=w.addStack();for(const letter of ["L","M","X","J","V","S","D"]){const cell=header.addStack();cell.size=new Size(0,19);cell.addSpacer();text(cell,letter,11,true);cell.addSpacer();header.addSpacer();}
for(let i=0;i<Math.ceil((first+total)/7);i++){const row=w.addStack();for(let j=0;j<7;j++){const day=i*7+j-first+1,cell=row.addStack();cell.size=new Size(28,23);cell.centerAlignContent();cell.addSpacer();if(day>0&&day<=total){if(day===now.getDate()){cell.backgroundColor=brown;cell.cornerRadius=9;const t=text(cell,String(day),13,true);t.textColor=Color.white();}else{text(cell,String(day),13);}}cell.addSpacer();row.addSpacer();}}}
w.addSpacer();w.refreshAfterDate=new Date(year,month,now.getDate()+1);Script.setWidget(w);if(!config.runsInWidget){await w.presentLarge();}Script.complete();
