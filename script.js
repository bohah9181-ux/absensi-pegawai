let data=[];

function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.style.display='none');
  document.getElementById(id).style.display='block';
}

function tambahData(){
  const nama=document.getElementById('nama').value;
  const tgl=document.getElementById('tanggal').value;
  const hadir=document.getElementById('hadir').value;
  const gaji=document.getElementById('gaji').value;

  if(!nama||!tgl) return alert('Lengkapi data!');
  data.push({nama,tgl,hadir:Number(hadir),gaji:Number(gaji)});
  renderInput();
  renderRekap();
  renderPengaturan();
}

function renderInput(){
  const div=document.getElementById('tabelInput');
  if(data.length===0){div.innerHTML='<p>Belum ada data.</p>';return;}
  let html='<table><tr><th>Nama</th><th>Tanggal</th><th>Hadir</th><th>Gaji</th></tr>';
  data.forEach(d=>{
    html+=`<tr><td>${d.nama}</td><td>${d.tgl}</td><td>${d.hadir}</td><td>${d.gaji}</td></tr>`;
  })
  html+='</table>';
  div.innerHTML=html;
}

function groupByPegawai(){
  const grup={};
  data.forEach(d=>{
    if(!grup[d.nama]) grup[d.nama]=[];
    grup[d.nama].push(d);
  });
  return grup;
}

function renderRekap(){
  const grup=groupByPegawai();
  const divPeg=document.getElementById('rekapPegawai');
  let html='';

  for(const nama in grup){
    let totalH=0,totalG=0;
    grup[nama].forEach(d=>{totalH+=d.hadir; totalG+=d.gaji});
    html+=`<div style="background:white;padding:10px;margin:10px 0;border-radius:8px">
      <h3>${nama}</h3>
      <p>Total Hadir: ${totalH}</p>
      <p>Total Pendapatan: ${totalG}</p>
    </div>`;
  }
  divPeg.innerHTML=html;

  // Rekap otomatis 2 minggu sekali
  const div=document.getElementById('rekapAuto');
  let r='';  
  for(const nama in grup){
    const sorted=grup[nama].sort((a,b)=>new Date(a.tgl)-new Date(b.tgl));
    let chunk=[];
    let start=null;

    sorted.forEach(item=>{
      if(!start) start=new Date(item.tgl);
      const diff=(new Date(item.tgl)-start)/(1000*60*60*24);
      if(diff<=14){
        chunk.push(item);
      } else{
        r+=renderChunk(nama,chunk);
        chunk=[item];
        start=new Date(item.tgl);
      }
    });
    if(chunk.length) r+=renderChunk(nama,chunk);
  }
  div.innerHTML=r;
}

function renderChunk(nama,arr){
  let th=0,tg=0;
  arr.forEach(a=>{th+=a.hadir; tg+=a.gaji});
  return `<div style='background:white;margin:10px 0;padding:10px;border-radius:8px'>
    <h3>${nama} — Rekap 2 Minggu</h3>
    <p>Kehadiran: ${th}</p>
    <p>Pendapatan: ${tg}</p>
  </div>`;
}

function renderPengaturan(){
  const div=document.getElementById('pengaturanList');
  if(data.length===0){div.innerHTML='<p>Belum ada data.</p>';return;}
  let html='<table><tr><th>Nama</th><th>Tanggal</th><th>Aksi</th></tr>';
  data.forEach((d,i)=>{
    html+=`<tr>
      <td>${d.nama}</td>
      <td>${d.tgl}</td>
      <td>
        <button onclick="hapus(${i})">Hapus</button>
      </td>
    </tr>`;
  })
  html+="</table>";
  div.innerHTML=html;
}

function hapus(i){
  if(confirm('Hapus data ini?')){
    data.splice(i,1);
    renderInput();
    renderRekap();
    renderPengaturan();
  }
}
