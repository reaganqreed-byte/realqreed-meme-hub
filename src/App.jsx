import { useState, useEffect } from "react";
// import { db, storage } from "./firebase";
// import { collection, addDoc, getDocs, orderBy, query } from "firebase/firestore";
// import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import "./styles.css";

function App() {
  const [memes, setMemes] = useState([]);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // fetchMemes();
    const storedMemes = localStorage.getItem("memes");
    if (storedMemes) {
      setMemes(JSON.parse(storedMemes));
    }
  }, []);

  // const fetchMemes = async () => {
  //   try {
  //     const q = query(collection(db, "memes"), orderBy("createdAt", "desc"));
  //     const querySnapshot = await getDocs(q);
  //     const memesData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  //     setMemes(memesData);
  //   } catch (error) {
  //     console.error("Error fetching memes:", error);
  //   }
  // };

  const handleFileChange = (event) => {
    setFile(event.target.files?.[0] || null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    if (!title.trim() || !file) {
      setMessage("Please add a title and upload an image.");
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append('meme', file);

    try {
      const response = await fetch('/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const data = await response.json();
      const newMeme = {
        id: crypto.randomUUID(),
        title: title.trim(),
        url: data.url,
        createdAt: new Date().toISOString().split("T")[0],
      };
      const updatedMemes = [newMeme, ...memes];
      setMemes(updatedMemes);
      localStorage.setItem("memes", JSON.stringify(updatedMemes));
      setMessage("Meme posted successfully!");
      setTitle("");
      setFile(null);
      event.target.reset();
    } catch (error) {
      console.error("Error uploading meme:", error);
      setMessage("Failed to post meme. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (meme) => {
    const link = document.createElement("a");
    link.href = meme.url;
    link.download = `${meme.title}.png`;
    link.click();
  };

  return (
    <div className="page-shell">
      <nav className="top-nav">
        <span className="brand">Real Qreed Meme Hub</span>
        <div className="nav-links">
          <a href="#upload">Upload</a>
          <a href="#gallery">Gallery</a>
        </div>
      </nav>

      <header className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">The Ultimate Meme Destination</p>
          <h1>Post, View, and Download Hilarious Memes</h1>
          <p className="hero-text">
            Join the fun! Share your best memes, browse the collection, and download your favorites. Powered by Real Qreed's legit meme tech.
          </p>
        </div>
      </header>

      <section id="upload" className="section">
        <div className="section-header">
          <h2>Post Your Meme</h2>
          <p>Upload a killer meme and give it a catchy title. Make it go viral!</p>
        </div>
        <div className="card">
          <form onSubmit={handleSubmit} className="meme-form">
            <label>
              Meme Title
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., 'When the code finally works'" />
            </label>
            <label>
              Upload Image
              <input type="file" accept="image/*" onChange={handleFileChange} />
            </label>
            <button type="submit" disabled={loading}>
              {loading ? "Posting..." : "Post Meme"}
            </button>
            {message && <p className="form-message">{message}</p>}
          </form>
        </div>
      </section>

      <section id="gallery" className="section">
        <div className="section-header">
          <h2>Meme Gallery</h2>
          <p>Check out the freshest memes from the community. Download and share!</p>
        </div>
        <div className="meme-gallery">
          {/* Sample Memes */}
          <article className="meme-card">
            <img src="https://i.imgur.com/q4Z8FRV.jpeg" alt="Sample Meme: When the deadline is tomorrow" loading="lazy" />
            <div className="meme-body">
              <div>
                <h3>When the deadline is tomorrow</h3>
                <p className="meme-meta">Classic programmer meme</p>
              </div>
              <div className="meme-actions">
                <button type="button" onClick={() => handleDownload({ url: "https://i.imgur.com/q4Z8FRV.jpeg", title: "When the deadline is tomorrow" })}>Download</button>
              </div>
            </div>
          </article>
          <article className="meme-card">
            <img src="https://i.imgur.com/9r1q7Vc.jpeg" alt="Sample Meme: This is fine dog" loading="lazy" />
            <div className="meme-body">
              <div>
                <h3>This is Fine</h3>
                <p className="meme-meta">Iconic meme about staying calm</p>
              </div>
              <div className="meme-actions">
                <button type="button" onClick={() => handleDownload({ url: "https://i.imgur.com/9r1q7Vc.jpeg", title: "This is Fine" })}>Download</button>
              </div>
            </div>
          </article>
          {memes.map((meme) => (
            <article key={meme.id} className="meme-card">
              <img src={meme.url} alt={meme.title} loading="lazy" />
              <div className="meme-body">
                <div>
                  <h3>{meme.title}</h3>
                  <p className="meme-meta">Posted on {meme.createdAt}</p>
                </div>
                <div className="meme-actions">
                  <button type="button" onClick={() => handleDownload(meme)}>Download</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
