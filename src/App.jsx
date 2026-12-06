import React, { useState, useEffect } from "react";

export default function App() {
  const [page, setPage] = useState("home");

  // Yashirin umumiy hisoblagich
  const [visitorCount, setVisitorCount] = useState(0);
  const [loadingCount, setLoadingCount] = useState(true);

  // Bu qurilma Elnurnikimi yoki yo'qmi
  const [isElnurDevice, setIsElnurDevice] = useState(false);

  // Parol modali (parol: elnur)
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);

  // Murojaat modali
  const [contactOpen, setContactOpen] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderMsg, setSenderMsg] = useState("");
  const [sentInfo, setSentInfo] = useState("");

  const API_UP_URL =
    "https://api.counterapi.dev/v1/elnur-8maktab-uz-owner-2026/visits/up";
  const API_GET_URL =
    "https://api.counterapi.dev/v1/elnur-8maktab-uz-owner-2026/visits";

  useEffect(() => {
    const ownerFlag = localStorage.getItem("school8_is_elnur_device");
    const elnurHere = ownerFlag === "true";
    setIsElnurDevice(elnurHere);

    // Agar bu qurilma Elnurniki bo'lsa, +1 qo'shmaydi, faqat joriy sonni oladi
    if (elnurHere) {
      fetch(API_GET_URL)
        .then((res) => res.json())
        .then((data) => {
          if (data && typeof data.count === "number") {
            setVisitorCount(data.count);
          }
          setLoadingCount(false);
        })
        .catch(() => {
          setLoadingCount(false);
        });
    } else {
      // Boshqa odam kirganda +1 qo'shadi
      fetch(API_UP_URL)
        .then((res) => res.json())
        .then((data) => {
          if (data && typeof data.count === "number") {
            setVisitorCount(data.count);
            localStorage.setItem("school8_backup_count", String(data.count));
          }
          setLoadingCount(false);
        })
        .catch(() => {
          const saved = localStorage.getItem("school8_backup_count");
          let fallback = 1;
          if (saved !== null) {
            fallback = Number(saved) + 1;
          }
          setVisitorCount(fallback);
          localStorage.setItem("school8_backup_count", String(fallback));
          setLoadingCount(false);
        });
    }
  }, []);

  function refreshLiveCount() {
    setLoadingCount(true);
    fetch(API_GET_URL)
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data.count === "number") {
          setVisitorCount(data.count);
        }
        setLoadingCount(false);
      })
      .catch(() => {
        setLoadingCount(false);
      });
  }

  function handlePasswordSubmit(e) {
    e.preventDefault();
    if (passwordInput === "elnur") {
      // Shu qurilmani Elnurniki deb belgilash (endidan keyin senga qo'shilmaydi)
      localStorage.setItem("school8_is_elnur_device", "true");
      setIsElnurDevice(true);
      setIsUnlocked(true);
      setPasswordModalOpen(false);
      setPasswordInput("");
      setPasswordError("");
      setPage("secret");
      refreshLiveCount();
    } else {
      setPasswordError("Parol noto'g'ri!");
    }
  }

  function handleContactSend(e) {
    e.preventDefault();
    if (senderName === "" || senderMsg === "") {
      setSentInfo("Iltimos, ism va xabarni kiriting.");
      return;
    }
    setSentInfo("Rahmat, " + senderName + "! Xabaringiz yuborildi.");
    setSenderName("");
    setSenderMsg("");
  }

  return (
    <div className="site-wrap">
      <style>{`
        * { box-sizing: border-box; }
        body {
          margin: 0;
          background: #050811;
          color: #f8fafc;
          font-family: 'Segoe UI', system-ui, sans-serif;
          overflow-x: hidden;
        }

        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 18px rgba(56, 189, 248, 0.35); }
          50% { box-shadow: 0 0 30px rgba(168, 85, 247, 0.65); }
        }
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(18px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .site-wrap {
          min-height: 100vh;
          background: radial-gradient(circle at top, #0f172a 0%, #050811 70%);
        }

        .header {
          position: sticky;
          top: 0;
          z-index: 20;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 14px 26px;
          background: rgba(8, 12, 24, 0.9);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid #1e293b;
        }

        .logo-area {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
        }

        .logo-ring {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: linear-gradient(135deg, #2563eb, #9333ea, #ec4899);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 900;
          font-size: 19px;
          animation: pulseGlow 3s infinite ease-in-out;
        }

        .nav-btns {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          align-items: center;
        }

        .btn-dark {
          background: #111827;
          color: #e2e8f0;
          border: 1px solid #334155;
          padding: 9px 15px;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .btn-dark:hover {
          border-color: #38bdf8;
          transform: translateY(-2px);
        }
        .btn-dark.active {
          background: #1d4ed8;
          border-color: #60a5fa;
          color: #ffffff;
        }

        .btn-primary {
          background: linear-gradient(90deg, #2563eb, #7c3aed);
          color: #ffffff;
          border: none;
          padding: 9px 16px;
          border-radius: 10px;
          font-weight: 700;
          cursor: pointer;
        }

        .container {
          max-width: 1120px;
          margin: 0 auto;
          padding: 28px 20px 60px;
          animation: fadeUp 0.4s ease-out;
        }

        .hero-card {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
          align-items: center;
          background: #0f172a;
          border: 1px solid #1e293b;
          border-radius: 20px;
          padding: 30px;
        }

        .grid-3 {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 18px;
          margin-top: 24px;
        }

        .info-card {
          background: #0f172a;
          border: 1px solid #1e293b;
          border-radius: 16px;
          padding: 22px;
          transition: transform 0.25s ease, border-color 0.25s ease;
        }
        .info-card:hover {
          transform: translateY(-5px);
          border-color: #38bdf8;
        }

        .secret-box {
          background: linear-gradient(135deg, #1e1b4b, #0f172a);
          border: 2px solid #a855f7;
          border-radius: 20px;
          padding: 32px;
          text-align: center;
          box-shadow: 0 0 35px rgba(168, 85, 247, 0.3);
        }

        .big-num {
          font-size: 62px;
          font-weight: 900;
          color: #38bdf8;
          margin: 10px 0;
        }

        .modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(2, 6, 23, 0.82);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          z-index: 60;
        }

        .modal-box {
          background: #0f172a;
          border: 1px solid #334155;
          border-radius: 18px;
          padding: 24px;
          width: 100%;
          max-width: 420px;
          animation: fadeUp 0.25s ease-out;
        }

        .field {
          width: 100%;
          background: #050811;
          color: #ffffff;
          border: 1px solid #334155;
          border-radius: 10px;
          padding: 11px 14px;
          font-size: 14px;
          margin-top: 6px;
        }
      `}</style>

      {/* Yuqori menyu */}
      <header className="header">
        <div className="logo-area" onClick={() => setPage("home")}>
          <div className="logo-ring">8</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: "18px" }}>
              8-MAKTAB SAYTI
            </div>
            <div style={{ fontSize: "12px", color: "#94a3b8" }}>
              Rasmiy Portal
            </div>
          </div>
        </div>

        <nav className="nav-btns">
          <button
            className={page === "home" ? "btn-dark active" : "btn-dark"}
            onClick={() => setPage("home")}
          >
            Bosh sahifa
          </button>

          <button
            className="btn-dark"
            onClick={() => {
              setSentInfo("");
              setContactOpen(true);
            }}
          >
            Murojaat
          </button>

          <button
            className="btn-dark"
            title="Admin"
            onClick={() => {
              if (isUnlocked) {
                setPage("secret");
                refreshLiveCount();
              } else {
                setPasswordError("");
                setPasswordModalOpen(true);
              }
            }}
          >
            {isUnlocked ? "🔓 Admin" : "🔐"}
          </button>
        </nav>
      </header>

      {/* BOSH SAHIFA */}
      {page === "home" && (
        <main className="container">
          <section className="hero-card">
            <div>
              <span
                style={{
                  background: "rgba(56, 189, 248, 0.15)",
                  color: "#7dd3fc",
                  padding: "5px 12px",
                  borderRadius: "999px",
                  fontSize: "12px",
                  fontWeight: 700
                }}
              >
                8-UMUMTA'LIM MAKTABI
              </span>
              <h1 style={{ fontSize: "34px", margin: "12px 0", lineHeight: 1.2 }}>
                Bilim, Texnologiya va Kelajak Liderlari Maskani
              </h1>
              <p style={{ color: "#94a3b8", lineHeight: 1.65 }}>
                8-maktab o'quvchilari uchun zamonaviy fan to'garaklari, IT
                laboratoriya, sport musobaqalari va olimpiada tayyorgarlik
                markazi.
              </p>
              <div style={{ display: "flex", gap: "12px", marginTop: "18px" }}>
                <button
                  className="btn-primary"
                  onClick={() => {
                    setSentInfo("");
                    setContactOpen(true);
                  }}
                >
                  Maktabga murojaat
                </button>
              </div>
            </div>

            <div
              style={{
                background: "linear-gradient(135deg, #1e1b4b, #0f172a)",
                border: "1px solid #334155",
                borderRadius: "16px",
                padding: "24px"
              }}
            >
              <h3 style={{ marginTop: 0, color: "#38bdf8" }}>
                Maktab Yo'nalishlari
              </h3>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: "18px",
                  color: "#cbd5e1",
                  lineHeight: 1.9
                }}
              >
                <li>Informatika va Veb-dasturlash</li>
                <li>Matematika va Fizika olimpiadalari</li>
                <li>Xorijiy tillar (Ingliz tili klubi)</li>
                <li>Sport va Shaxmat sektsiyalari</li>
              </ul>
            </div>
          </section>

          <section className="grid-3">
            <div className="info-card">
              <h3 style={{ marginTop: 0, color: "#38bdf8" }}>IT To'garaklari</h3>
              <p style={{ color: "#94a3b8", margin: 0, lineHeight: 1.55 }}>
                O'quvchilar zamonaviy dasturlash tillari va veb-sayt yaratishni
                amaliy loyihalar orqali o'rganmoqda.
              </p>
            </div>
            <div className="info-card">
              <h3 style={{ marginTop: 0, color: "#a855f7" }}>Fan Yutuqlari</h3>
              <p style={{ color: "#94a3b8", margin: 0, lineHeight: 1.55 }}>
                Tuman va viloyat fan olimpiadalarida maktabimiz o'quvchilari
                faxrli o'rinlarni egallab kelmoqda.
              </p>
            </div>
            <div className="info-card">
              <h3 style={{ marginTop: 0, color: "#ec4899" }}>Sport Hayoti</h3>
              <p style={{ color: "#94a3b8", margin: 0, lineHeight: 1.55 }}>
                Sinflar o'rtasida muntazam ravishda futbol, basketbol va shaxmat
                turnirlari o'tkaziladi.
              </p>
            </div>
          </section>
        </main>
      )}

      {/* FAQAT ELNUR KIRADIGAN YASHIRIN SAHIFA */}
      {page === "secret" && isUnlocked && (
        <main className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "20px"
            }}
          >
            <div>
              <h2 style={{ margin: 0, fontSize: "26px", color: "#38bdf8" }}>
                Salom, Elnur!
              </h2>
              <p style={{ color: "#94a3b8", margin: "4px 0 0" }}>
                {isElnurDevice
                  ? "Bu qurilma sizniki deb belgilangan — siz kirsangiz son qo'shilmaydi."
                  : "Boshqa odamlar kirganda son +1 qo'shiladi."}
              </p>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button className="btn-primary" onClick={refreshLiveCount}>
                🔄 Yangilash
              </button>
              <button
                className="btn-dark"
                onClick={() => {
                  setIsUnlocked(false);
                  setPage("home");
                }}
              >
                🔒 Chiqish
              </button>
            </div>
          </div>

          <div className="secret-box">
            <div style={{ color: "#cbd5e1", fontSize: "14px", fontWeight: 700 }}>
              BOSHQA ODAMLAR KIRGAN SONI
            </div>
            <div className="big-num">
              {loadingCount ? "..." : visitorCount + " ta odam"}
            </div>
            <div style={{ color: "#34d399", fontSize: "13px" }}>
              ● Sizga qo'shilmaydi, faqat boshqa odamlar kirganda o'sadi
            </div>
          </div>
        </main>
      )}

      {/* PAROL KIRITISH MODALI */}
      {passwordModalOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setPasswordModalOpen(false)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "12px"
              }}
            >
              <h3 style={{ margin: 0, fontSize: "19px" }}>🔐 Parolni kiriting</h3>
              <button
                className="btn-dark"
                onClick={() => setPasswordModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handlePasswordSubmit}>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Parol..."
                className="field"
                autoFocus
              />

              {passwordError !== "" && (
                <div
                  style={{
                    color: "#f87171",
                    fontSize: "13px",
                    marginTop: "8px",
                    fontWeight: 600
                  }}
                >
                  {passwordError}
                </div>
              )}

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                  marginTop: "16px"
                }}
              >
                <button
                  type="button"
                  className="btn-dark"
                  onClick={() => setPasswordModalOpen(false)}
                >
                  Yopish
                </button>
                <button type="submit" className="btn-primary">
                  Kirish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MUROJAAT MODALI */}
      {contactOpen && (
        <div className="modal-backdrop" onClick={() => setContactOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "12px"
              }}
            >
              <h3 style={{ margin: 0, fontSize: "19px" }}>
                8-Maktabga murojaat
              </h3>
              <button className="btn-dark" onClick={() => setContactOpen(false)}>
                ✕
              </button>
            </div>

            <form
              onSubmit={handleContactSend}
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <input
                type="text"
                placeholder="Ismingiz"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="field"
              />
              <textarea
                rows="4"
                placeholder="Xabar matni..."
                value={senderMsg}
                onChange={(e) => setSenderMsg(e.target.value)}
                className="field"
              />
              <button
                type="submit"
                className="btn-primary"
                style={{ marginTop: "6px" }}
              >
                Yuborish
              </button>

              {sentInfo !== "" && (
                <div
                  style={{ color: "#34d399", fontSize: "14px", fontWeight: 600 }}
                >
                  {sentInfo}
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}