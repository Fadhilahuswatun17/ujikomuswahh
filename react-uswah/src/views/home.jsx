export default function Home() {
    return (
        <div className="p-5 mb-4 rounded-3"
             style={{
                 background: "linear-gradient(135deg, #b3e5ff, #d8f3ff)",
                 border: "2px solid #ffffff",
                 boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                 position: "relative",
                 overflow: "hidden"
             }}
        >

            {/* Dekorasi bintang laut dan kerang */}
            <div style={{ position: "absolute", top: "20px", right: "30px", fontSize: "60px", opacity: 0.4 }}>
                ⭐
            </div>
            <div style={{ position: "absolute", bottom: "10px", left: "25px", fontSize: "60px", opacity: 0.4 }}>
                🐚
            </div>

            <div className="container-fluid py-5 text-center">
                <h1 className="fw-bold"
                    style={{
                        fontSize: "45px",
                        color: "#005f8f",
                        textShadow: "1px 2px 3px rgba(0,0,0,0.15)"
                    }}
                >
                    Selamat Datang di Sistem Perpustakaan 🌊📚
                </h1>

                <p className="fs-4 mt-3"
                   style={{
                       color: "#045d75",
                       maxWidth: "700px",
                       margin: "0 auto"
                   }}
                >
                    Temukan berbagai koleksi buku dengan suasana tenang seperti pantai,
                    ditemani angin laut dan keindahan kerang yang menenangkan.  
                    Jelajahi pengetahuan seluas samudra! 🌅🐠
                </p>

                <div className="mt-4 d-flex justify-content-center gap-3">
                    <a href="/login"
                       className="btn btn-primary px-4 py-2"
                       style={{ backgroundColor: "#3da9fc", border: "none" }}>
                        Login
                    </a>

                    <a href="/register"
                       className="btn btn-outline-primary px-4 py-2"
                       style={{ borderColor: "#3da9fc", color: "#005f8f" }}>
                        Register
                    </a>
                </div>
            </div>
        </div>
    )
}
