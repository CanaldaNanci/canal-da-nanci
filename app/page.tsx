export default function Home() {
  return (
    <main style={{ backgroundColor: "black", color: "white", minHeight: "100vh", padding: "40px" }}>
      <h1 style={{ fontSize: "40px", marginBottom: "20px", color: "#f97316" }}>
        Bem-vindo ao Canal da Nanci
      </h1>

      <p style={{ marginBottom: "30px" }}>
        Reacts de Naruto, animes, séries e filmes ao vivo na Twitch.
      </p>

      <iframe
        src="https://player.twitch.tv/?channel=canaldananci&parent=canal-da-nanci.vercel.app"
        height="480"
        width="100%"
        allowFullScreen
      ></iframe>
    </main>
  );
}
