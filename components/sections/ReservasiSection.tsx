"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionTitle } from "@/components/common/SectionTitle";
import { buildWAReservationLink } from "@/constants";

const inp: React.CSSProperties = {
  width: "100%", background: "white", border: "2px solid rgba(227,77,77,0.13)",
  borderRadius: 18, padding: "13px 16px", fontSize: 14, color: "#2B2B2B",
  fontFamily: "Nunito, sans-serif", outline: "none", boxSizing: "border-box",
  transition: "border-color 0.2s",
};
const lbl: React.CSSProperties = {
  display: "block", fontSize: 13, fontWeight: 700,
  fontFamily: "'Baloo 2',sans-serif", color: "#2B2B2B", marginBottom: 8,
};

export function ReservasiSection() {
  const [form, setForm] = useState({ name: "", date: "", time: "", guests: "", notes: "" });
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const ch = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.date || !form.time || !form.guests) { alert("Mohon lengkapi semua field!"); return; }
    window.open(buildWAReservationLink(form), "_blank");
  };
  const minDate = new Date().toISOString().split("T")[0];

  return (
    <section style={{ background: "white", padding: "80px 16px" }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        <SectionTitle title="Reservasi Meja" subtitle="Pastikan meja kamu sudah siap—reservasi dulu biar makin nyaman!" emoji="📅" />
        <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }}
          style={{ marginTop: 36, background: "#FFF6EF", borderRadius: 28, padding: 32, boxShadow: "0 6px 24px rgba(43,43,43,0.08)", border: "1px solid rgba(227,77,77,0.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", background: "rgba(37,211,102,0.1)", borderRadius: 16, border: "1px solid rgba(37,211,102,0.2)", marginBottom: 24 }}>
            <span style={{ fontSize: 20 }}>💬</span>
            <p style={{ fontSize: 13, fontWeight: 600, color: "#2B2B2B", margin: 0 }}>Data reservasi kamu akan langsung terkirim ke WhatsApp kami!</p>
          </div>
          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div>
              <label style={lbl}>Nama Lengkap *</label>
              <input type="text" name="name" value={form.name} onChange={ch} placeholder="Contoh: Budi Santoso" required style={inp} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div>
                <label style={lbl}>Tanggal *</label>
                <input type="date" name="date" value={form.date} onChange={ch} min={minDate} required style={inp} />
              </div>
              <div>
                <label style={lbl}>Jam *</label>
                <select name="time" value={form.time} onChange={ch} required style={inp}>
                  <option value="">Pilih jam</option>
                  {["11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30","18:00","18:30","19:00","19:30","20:00","20:30"].map(t => (
                    <option key={t} value={t}>{t} WIB</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label style={lbl}>Jumlah Tamu *</label>
              <select name="guests" value={form.guests} onChange={ch} required style={inp}>
                <option value="">Pilih jumlah tamu</option>
                {["1 orang","2 orang","3 orang","4 orang","5 orang","6-10 orang","10+ orang"].map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={lbl}>Catatan (opsional)</label>
              <textarea name="notes" value={form.notes} onChange={ch} rows={3} placeholder="Contoh: ada ulang tahun, alergi makanan, dll." style={{ ...inp, resize: "none" }} />
            </div>
            <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, background: "#25D366", color: "white", padding: "16px", borderRadius: 22, fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: 16, border: "none", cursor: "pointer", boxShadow: "0 6px 20px rgba(37,211,102,0.28)", marginTop: 4 }}>
              <span style={{ fontSize: 20 }}>💬</span> Kirim Reservasi via WhatsApp
            </motion.button>
            <p style={{ textAlign: "center", fontSize: 12, color: "#705C50", margin: 0 }}>* Reservasi dikonfirmasi oleh tim kami dalam 1×24 jam</p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
