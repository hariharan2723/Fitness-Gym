export default function Programs() {
  const data = [
    { name: "Weight Training", img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61" },
    { name: "Cardio", img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b" },
    { name: "CrossFit", img: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712" }
  ];

  return (
    <div className="programs" style={{
      backgroundImage:
      "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48')" }}>
      <h2>Our Programs</h2>

      <div className="program-grid">
        {data.map((p, i) => (
          <div className="program-card" key={i}>
            <img src={p.img} />
            <h3>{p.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
