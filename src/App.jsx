import React, { useEffect, useState } from 'react'


export default function App() {
  const [barang, setBarang] = useState([]);
  const [form, setform] = useState({
    nama_barang: "",
    stok: ""
  });

  const API = "http://localhost:3000/inventory"

  useEffect(() => {
    fetch(API)
      .then(res => res.json)
  })

  const tambahBarang = (async) => {
    if (!from.namabarang || !from.stok)

  const dataBaru = {
  stok: Number(form.stok),
  harga: Number(form.harga)
  };

  const res = await fetch(API, {
  method: "POST",
  headers: {
  "Content-Type": "application/json"
     },
      body: JSON.stringify(dataBaru)
    });

  return (
    <div>
      <h1>inventory</h1>

      <Card className="">
        <h4>Nama barang</h4>
        <input
          name="nama_barang"
          placeholder="nama barang"
          value={form.namabarang}
        />
        <h4>Stok</h4>
        <input
          name='stok'
          placeholder='stok'
          value={form.stok}
        />

        <Button type="submit">tambah barang</Button>
      </Card>
    </div>
  )

}
}