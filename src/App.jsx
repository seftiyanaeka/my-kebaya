import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import "./App.css";

// 🔥 Supabase Client
const supabaseUrl = "https://vaftxahtkmotuyanvfwi.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZhZnR4YWh0a21vdHV5YW52ZndpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMyNzg5NTksImV4cCI6MjA3ODg1NDk1OX0._OS4rO-T1wUZjYrHuug-sbvNLuynumiHd07UegOH-Ps";

const supabase = createClient(supabaseUrl, supabaseKey);

function App() {
  return (
    <div>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-box">
          <h1>Sewa Kebaya Elegan Untuk Segala Acara</h1>
          <p>Pilihan kebaya terbaik dengan kualitas premium untuk tampil elegan dan mempesona.</p>
          <a href="#koleksi" className="btn-primary">Lihat Koleksi</a>
        </div>
      </section>

      {/* Koleksi Section */}
      <section className="koleksi" id="koleksi">
        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Koleksi Kebaya</h2>

        <div className="product-list">
          {/* Produk 1 */}
          <div className="product-card">
            <img src="https://www.sukkhacitta.com/cdn/shop/files/SukkhaCitta_KEMBANG__Embroidered_Kebaya_Catalog_Resized_2024Reshoot_9.jpg?v=1729238613" alt="Kebaya Pink" />
            <h3>Kebaya Pink Premium</h3>
            <p className="harga">Rp 250.000</p>
          </div>

          {/* Produk 2 */}
          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb" alt="Kebaya Gold" />
            <h3>Kebaya Gold Elegan</h3>
            <p className="harga">Rp 300.000</p>
          </div>

          {/* Produk 3 */}
          <div className="product-card">
            <img src="https://img.lazcdn.com/g/ff/kf/S6002b578d60c44a09897a2a4a68e0fbdA.jpg_720x720q80.jpg" alt="Kebaya Hijau" />
            <h3>Kebaya Hijau Modern</h3>
            <p className="harga">Rp 280.000</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default App;
