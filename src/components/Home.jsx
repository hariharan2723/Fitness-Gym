export default function Home() {
  return (
    <div
      className="home"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48')",
      }}
    >
      <div className="home-overlay">
        <h1>Welcome to FIT<span>GYM</span></h1>
        <h2>Fitness & Gym Management System</h2>
        <p>Train Hard • Stay Fit • Never Give Up</p>
        <button>Join Now</button>
      </div>
    </div>
  );
}
