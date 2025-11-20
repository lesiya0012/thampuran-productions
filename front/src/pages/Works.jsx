const Works = () => (
  <div className="p-10">
    <h2 className="text-3xl font-semibold mb-6 text-center">Our Portfolio</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <img src="https://source.unsplash.com/featured/?model" alt="Model" className="rounded shadow" />
      <img src="https://source.unsplash.com/featured/?advertising" alt="Ad" className="rounded shadow" />
      <img src="https://source.unsplash.com/featured/?photography" alt="Photography" className="rounded shadow" />
    </div>
  </div>
);
export default Works;