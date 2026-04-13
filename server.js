const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let daftarDonasi = [];

app.post("/webhook", (req, res) => {
  const data = req.body;
  const donasiBaru = {
    nama: data.nama_supporter || data.name || "Seseorang", 
    nominal: data.nominal || data.amount || 0,
    pesan: data.pesan || data.message || "Tanpa Pesan"
  };

  daftarDonasi.push(donasiBaru);
  console.log("DONASI MASUK DARI:", donasiBaru.nama);
  res.status(200).send("OK");
});

app.get("/roblox-get", (req, res) => {
  if (daftarDonasi.length > 0) {
    res.json({ adaDonasi: true, data: daftarDonasi });
    daftarDonasi = [];
  } else {
    res.json({ adaDonasi: false });
  }
});

const port = process.env.PORT || 10000;
app.listen(port, () => {
  console.log("Server Roblox & SociaBuzz Aktif di port " + port);
});
