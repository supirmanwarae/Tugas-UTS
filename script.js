const form=document.getElementById("studentForm");
const photoInput=document.getElementById("foto");
const fields=["nama","nim","email","deskripsi","kampus","prodi","semester","skills","project","sertifikat","sosial"];
const saved=JSON.parse(localStorage.getItem("studentPortfolio")||"{}");
function showData(data){
 const outputs={nama:"previewNama",nim:"previewNim",email:"previewEmail",deskripsi:"previewDeskripsi",kampus:"previewKampus",prodi:"previewProdi",semester:"previewSemester",skills:"previewSkills",project:"previewProject",sertifikat:"previewSertifikat",sosial:"previewSosial"};
 Object.entries(outputs).forEach(([key,id])=>{if(data[key])document.getElementById(id).textContent=data[key]});
 if(data.foto){const img=document.getElementById("previewFoto");img.src=data.foto;img.hidden=false}
}
fields.forEach(id=>{if(saved[id])document.getElementById(id).value=saved[id]});
showData(saved);
form.addEventListener("submit",event=>{
 event.preventDefault();const data={};
 fields.forEach(id=>data[id]=document.getElementById(id).value.trim());
 const file=photoInput.files[0];
 function save(photo){data.foto=photo||saved.foto||"";localStorage.setItem("studentPortfolio",JSON.stringify(data));showData(data);alert("Portfolio berhasil disimpan!")}
 if(file){
  if(!file.type.startsWith("image/")){alert("Pilih file gambar.");return}
  if(file.size>1024*1024){alert("Ukuran foto maksimal 1 MB.");return}
  const reader=new FileReader();reader.onload=()=>save(reader.result);reader.readAsDataURL(file);
 }else save("");
});