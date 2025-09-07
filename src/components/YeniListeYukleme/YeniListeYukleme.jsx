import React from 'react'
import * as XLSX from "xlsx";
import axios from "axios";
import { Decimal128 } from 'mongodb';

export default function YeniListeYukleme() {
  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      const data = new Uint8Array(evt.target.result);
      const workbook = XLSX.read(data, { type: "array" });

      // İlk sayfayı al
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(worksheet, { header: 1 }); // raw array

      // İlk satır başlıklar
      const headers = rows[0];
      // Geri kalan satırlar ürün verileri
      const dataRows = rows.slice(1);

      // Örn: name = ilk sütun, fiyat = 2. sütun
      const products = dataRows.map((row) => ({
            partnerId: row[0],
            barkod: row[1],
            komisyon: Number(row[2]),
            modelKodu: row[3],
            urunRengi: row[4],
            beden: row[5],
            boyut: row[6],
            cinsiyet: row[7],
            marka: row[8],
            kategori: row[9],
            stokKodu: row[10],
            ad: row[11],
            aciklama: row[12],
            piyasaFiyat: Decimal128(row[13]),
            satisFiyat: Decimal128(row[14]),
            buyboxFiyat: Decimal128(row[15]),
            stok: row[16],
            KDVSatis: row[17],
            desi: row[18],
            gorsel1: row[19],
            gorsel2: row[20],
            gorsel3: row[21],
            gorsel4: row[22],
            gorsel5: row[23],
            gorsel6: row[24],
            gorsel7: row[25],
            gorsel8: row[26],
            sevkiyatSuresi: row[27],
            sevkiyatTipi: row[28],
            durum: row[29],
            neYapmaliyim: row[30],
            trendyolLinki: row[31]
      }));

      console.log("Oluşan JSON:", products);

      try {
        // API'ye gönder
        await axios.post("http://localhost:5000/products/bulk", products);
        alert("Ürünler başarıyla gönderildi!");
      } catch (err) {
        console.error("API hatası:", err);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <div className='p4'>
      <h2>Excel Ürün Yükleyici</h2>
      <input type="file" accept=".xlsx,.xls,.csv" onChange={handleFile} />
    </div>
  )
}
