import React, { useEffect, useState } from "react";
import { Check, Copy, Mail, Send, X } from "lucide-react";

const ContactModal = ({ isOpen, initialSubject = "", profile, onClose }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: initialSubject,
    message: "",
  });
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    setForm((prev) => ({ ...prev, subject: initialSubject || prev.subject }));
  }, [initialSubject]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatusMessage(`Email: ${profile.email}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      form.subject || `Pesan Portofolio dari ${form.name}`
    );
    const body = encodeURIComponent(
      `Halo ${profile.fullName},\n\nNama: ${form.name}\nEmail: ${form.email}\n\nPesan:\n${form.message}`
    );

    if (profile.whatsapp) {
      const waText = encodeURIComponent(
        `Halo ${profile.fullName}, saya ${form.name} (${form.email}).\nSubjek: ${
          form.subject || "-"
        }\n\n${form.message}`
      );
      window.open(
        `https://wa.me/${profile.whatsapp}?text=${waText}`,
        "_blank",
        "noopener,noreferrer"
      );
      setStatusMessage("Membuka WhatsApp untuk mengirim pesan...");
    } else if (profile.email) {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatusMessage("Membuka aplikasi email kamu...");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-panel rounded-3xl w-full max-w-xl p-6 sm:p-8 relative max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-10 h-10 rounded-full glass-cta text-[#38bdf8] flex items-center justify-center"
          aria-label="Tutup dialog kontak"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6 pr-12">
          <p className="text-xs font-semibold text-[#38bdf8] mb-1.5">
            Hubungi Saya
          </p>
          <h3 className="font-sans text-2xl sm:text-3xl font-bold text-white">
            Kirim Pesan
          </h3>

          {profile.email && (
            <div className="flex flex-wrap items-center gap-2.5 mt-3 text-sm text-[#94a3b8]">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-[#38bdf8]" />
                {profile.email}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-[#070d1a] border border-sky-400/20 text-[#cbd5e1] hover:text-[#38bdf8] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Salin
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-medium text-[#94a3b8]">
                Nama Lengkap
              </span>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Nama kamu"
                className="mt-1.5 w-full rounded-xl bg-[#070d1a] border border-sky-400/20 px-4 py-3 text-sm text-white placeholder-[#64748b] focus:outline-none focus:border-[#38bdf8]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#94a3b8]">Email</span>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="kamu@email.com"
                className="mt-1.5 w-full rounded-xl bg-[#070d1a] border border-sky-400/20 px-4 py-3 text-sm text-white placeholder-[#64748b] focus:outline-none focus:border-[#38bdf8]"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#94a3b8]">Subjek</span>
            <input
              type="text"
              required
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Contoh: Kolaborasi Proyek / Security Audit / Web Dev"
              className="mt-1.5 w-full rounded-xl bg-[#070d1a] border border-sky-400/20 px-4 py-3 text-sm text-white placeholder-[#64748b] focus:outline-none focus:border-[#38bdf8]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[#94a3b8]">Pesan</span>
            <textarea
              rows="4"
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Ceritakan singkat kebutuhan atau pesan kamu..."
              className="mt-1.5 w-full rounded-xl bg-[#070d1a] border border-sky-400/20 px-4 py-3 text-sm text-white placeholder-[#64748b] focus:outline-none focus:border-[#38bdf8] resize-none"
            />
          </label>

          {statusMessage && (
            <p className="text-xs text-[#38bdf8]">{statusMessage}</p>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="blue-cta inline-flex items-center gap-2 text-white font-semibold text-sm px-6 py-3 rounded-full"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Pesan</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactModal;
