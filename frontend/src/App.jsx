import { useState, useRef } from "react"
import axios from "axios"

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background: #0d1a0f;
  }

  .plantcare-root {
    min-height: 100vh;
    background:
      radial-gradient(ellipse at 20% 50%, rgba(34, 85, 34, 0.25) 0%, transparent 60%),
      radial-gradient(ellipse at 80% 20%, rgba(22, 60, 22, 0.3) 0%, transparent 50%),
      radial-gradient(ellipse at 60% 80%, rgba(15, 45, 20, 0.2) 0%, transparent 50%),
      #0d1a0f;
    font-family: 'DM Sans', sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px 20px;
    position: relative;
    overflow: hidden;
  }

  /* Decorative leaf shapes */
  .plantcare-root::before {
    content: '';
    position: fixed;
    top: -120px;
    right: -80px;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(56, 130, 56, 0.12) 0%, transparent 70%);
    border-radius: 60% 40% 70% 30% / 50% 60% 40% 70%;
    animation: floatShape 8s ease-in-out infinite;
    pointer-events: none;
  }

  .plantcare-root::after {
    content: '';
    position: fixed;
    bottom: -100px;
    left: -60px;
    width: 350px;
    height: 350px;
    background: radial-gradient(circle, rgba(40, 110, 40, 0.1) 0%, transparent 70%);
    border-radius: 40% 60% 30% 70% / 60% 40% 70% 50%;
    animation: floatShape 10s ease-in-out infinite reverse;
    pointer-events: none;
  }

  @keyframes floatShape {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(5deg); }
  }

  .card {
    background: rgba(18, 32, 18, 0.85);
    border: 1px solid rgba(80, 160, 80, 0.2);
    border-radius: 24px;
    padding: 52px 48px;
    width: 100%;
    max-width: 480px;
    backdrop-filter: blur(20px);
    box-shadow:
      0 0 0 1px rgba(80, 160, 80, 0.08),
      0 40px 80px rgba(0, 0, 0, 0.5),
      0 0 60px rgba(40, 100, 40, 0.08) inset;
    position: relative;
    animation: cardIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  @keyframes cardIn {
    from { opacity: 0; transform: translateY(24px) scale(0.97); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  .logo-wrap {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 10px;
  }

  .leaf-icon {
    width: 48px;
    height: 48px;
    background: linear-gradient(135deg, #2d7a2d, #4ead4e);
    border-radius: 50% 20% 50% 20%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    box-shadow: 0 4px 20px rgba(78, 173, 78, 0.3);
    flex-shrink: 0;
  }

  h1 {
    font-family: 'Playfair Display', serif;
    font-size: 2rem;
    color: #e8f5e8;
    line-height: 1.1;
    letter-spacing: -0.5px;
  }

  h1 em {
    font-style: italic;
    color: #6fcf6f;
  }

  .subtitle {
    font-size: 0.85rem;
    color: rgba(160, 200, 160, 0.6);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 36px;
    padding-left: 62px;
  }

  .divider {
    height: 1px;
    background: linear-gradient(to right, transparent, rgba(80, 160, 80, 0.3), transparent);
    margin-bottom: 36px;
  }

  /* Upload zone */
  .upload-zone {
    border: 2px dashed rgba(80, 160, 80, 0.3);
    border-radius: 16px;
    padding: 36px 20px;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s ease;
    background: rgba(30, 55, 30, 0.3);
    position: relative;
    overflow: hidden;
    margin-bottom: 20px;
  }

  .upload-zone:hover,
  .upload-zone.drag-over {
    border-color: rgba(111, 207, 111, 0.6);
    background: rgba(40, 75, 40, 0.4);
    box-shadow: 0 0 30px rgba(78, 173, 78, 0.1) inset;
  }

  .upload-zone input[type="file"] {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
    width: 100%;
    height: 100%;
  }

  .upload-icon {
    font-size: 2.5rem;
    margin-bottom: 12px;
    display: block;
    filter: drop-shadow(0 0 8px rgba(78, 173, 78, 0.4));
  }

  .upload-label {
    font-size: 0.95rem;
    color: rgba(180, 220, 180, 0.8);
    font-weight: 400;
    line-height: 1.5;
  }

  .upload-label strong {
    color: #6fcf6f;
    font-weight: 500;
  }

  .upload-hint {
    font-size: 0.75rem;
    color: rgba(140, 180, 140, 0.45);
    margin-top: 6px;
  }

  /* File preview */
  .file-preview {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 16px;
    background: rgba(40, 75, 40, 0.4);
    border: 1px solid rgba(111, 207, 111, 0.25);
    border-radius: 12px;
    margin-bottom: 20px;
    animation: slideIn 0.3s ease both;
  }

  @keyframes slideIn {
    from { opacity: 0; transform: translateY(-8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .file-thumb {
    width: 52px;
    height: 52px;
    border-radius: 8px;
    object-fit: cover;
    border: 1px solid rgba(111, 207, 111, 0.2);
    flex-shrink: 0;
  }

  .file-meta {
    flex: 1;
    min-width: 0;
  }

  .file-name {
    font-size: 0.85rem;
    color: #c8e6c8;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .file-size {
    font-size: 0.75rem;
    color: rgba(140, 180, 140, 0.5);
    margin-top: 2px;
  }

  .file-check {
    font-size: 1.2rem;
    color: #6fcf6f;
  }

  /* Button */
  .btn {
    width: 100%;
    padding: 16px;
    background: linear-gradient(135deg, #2d7a2d 0%, #3d9e3d 50%, #2d7a2d 100%);
    background-size: 200% 200%;
    border: none;
    border-radius: 12px;
    color: #e8f5e8;
    font-family: 'DM Sans', sans-serif;
    font-size: 1rem;
    font-weight: 500;
    letter-spacing: 0.02em;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(45, 122, 45, 0.35);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.05), transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }

  .btn:hover:not(:disabled) {
    background-position: right center;
    box-shadow: 0 6px 30px rgba(45, 122, 45, 0.5);
    transform: translateY(-1px);
  }

  .btn:hover:not(:disabled)::before { opacity: 1; }

  .btn:active:not(:disabled) { transform: translateY(0); }

  .btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    transform: none;
  }

  /* Spinner */
  .spinner {
    width: 18px;
    height: 18px;
    border: 2px solid rgba(255,255,255,0.25);
    border-top-color: #fff;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  /* Result */
  .result-box {
    margin-top: 24px;
    padding: 20px 22px;
    border-radius: 14px;
    animation: resultIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
    position: relative;
    overflow: hidden;
  }

  @keyframes resultIn {
    from { opacity: 0; transform: scale(0.96) translateY(8px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }

  .result-box.healthy {
    background: rgba(30, 70, 30, 0.5);
    border: 1px solid rgba(111, 207, 111, 0.35);
  }

  .result-box.diseased {
    background: rgba(80, 40, 20, 0.5);
    border: 1px solid rgba(220, 140, 60, 0.35);
  }

  .result-box.neutral {
    background: rgba(30, 50, 60, 0.5);
    border: 1px solid rgba(100, 160, 200, 0.25);
  }

  .result-label {
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    font-weight: 500;
    margin-bottom: 8px;
  }

  .result-box.healthy .result-label { color: rgba(111, 207, 111, 0.6); }
  .result-box.diseased .result-label { color: rgba(220, 140, 60, 0.6); }
  .result-box.neutral .result-label { color: rgba(100, 160, 200, 0.6); }

  .result-text {
    font-family: 'Playfair Display', serif;
    font-size: 1.25rem;
    line-height: 1.4;
  }

  .result-box.healthy .result-text { color: #b8eab8; }
  .result-box.diseased .result-text { color: #f0c090; }
  .result-box.neutral .result-text { color: #b0d4f0; }

  /* Glow pulse on result */
  .result-box::after {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: 14px;
    opacity: 0;
    animation: pulse 2s ease-in-out 0.5s infinite;
    pointer-events: none;
  }

  .result-box.healthy::after { box-shadow: 0 0 20px rgba(111, 207, 111, 0.2); }
  .result-box.diseased::after { box-shadow: 0 0 20px rgba(220, 140, 60, 0.2); }

  @keyframes pulse {
    0%, 100% { opacity: 0; }
    50% { opacity: 1; }
  }

  /* Error */
  .error-box {
    margin-top: 16px;
    padding: 14px 16px;
    background: rgba(80, 20, 20, 0.45);
    border: 1px solid rgba(200, 70, 70, 0.3);
    border-radius: 10px;
    font-size: 0.85rem;
    color: rgba(240, 160, 160, 0.9);
    animation: slideIn 0.3s ease both;
  }

  .footer-note {
    margin-top: 28px;
    text-align: center;
    font-size: 0.72rem;
    color: rgba(120, 160, 120, 0.35);
    letter-spacing: 0.04em;
  }
`

function getResultType(text) {
  const lower = text.toLowerCase()
  if (lower.includes("healthy") || lower.includes("no disease") || lower.includes("normal")) return "healthy"
  if (lower.includes("disease") || lower.includes("blight") || lower.includes("rust") ||
      lower.includes("spot") || lower.includes("mold") || lower.includes("rot") ||
      lower.includes("wilt") || lower.includes("infected")) return "diseased"
  return "neutral"
}

function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + " B"
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
  return (bytes / (1024 * 1024)).toFixed(1) + " MB"
}

export default function App() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [dragOver, setDragOver] = useState(false)

  const handleFile = (f) => {
    if (!f) return
    setFile(f)
    setResult("")
    setError("")
    const reader = new FileReader()
    reader.onload = (e) => setPreview(e.target.result)
    reader.readAsDataURL(f)
  }

  const upload = async () => {
    if (!file) return
    setLoading(true)
    setError("")
    setResult("")
    try {
      const formData = new FormData()
      formData.append("file", file)
      const res = await axios.post(
        "https://plantcare-ai1.onrender.com/predict",
        formData
      )
      setResult(res.data.prediction)
    } catch (e) {
      setError("Analysis failed. Please check your connection and try again.")
    } finally {
      setLoading(false)
    }
  }

  const resultType = result ? getResultType(result) : "neutral"

  return (
    <>
      <style>{styles}</style>
      <div className="plantcare-root">
        <div className="card">
          <div className="logo-wrap">
            <div className="leaf-icon">🌿</div>
            <h1>Plant<em>Care</em> AI</h1>
          </div>
          <p className="subtitle">Disease Detection System</p>
          <div className="divider" />

          <div
            className={`upload-zone${dragOver ? " drag-over" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragOver(false)
              handleFile(e.dataTransfer.files[0])
            }}
          >
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleFile(e.target.files[0])}
            />
            <span className="upload-icon">🍃</span>
            <p className="upload-label">
              <strong>Click to upload</strong> or drag & drop
            </p>
            <p className="upload-hint">PNG, JPG, WEBP up to 10MB</p>
          </div>

          {file && (
            <div className="file-preview">
              {preview && <img src={preview} alt="preview" className="file-thumb" />}
              <div className="file-meta">
                <div className="file-name">{file.name}</div>
                <div className="file-size">{formatFileSize(file.size)}</div>
              </div>
              <span className="file-check">✓</span>
            </div>
          )}

          <button
            className="btn"
            onClick={upload}
            disabled={!file || loading}
          >
            {loading ? (
              <>
                <div className="spinner" />
                Analysing plant…
              </>
            ) : (
              <>🔬 Detect Disease</>
            )}
          </button>

          {error && <div className="error-box">⚠ {error}</div>}

          {result && (
            <div className={`result-box ${resultType}`}>
              <div className="result-label">
                {resultType === "healthy" ? "✦ Diagnosis" : resultType === "diseased" ? "⚠ Diagnosis" : "◈ Result"}
              </div>
              <div className="result-text">{result}</div>
            </div>
          )}

          <p className="footer-note">Powered by machine learning · For informational use only</p>
        </div>
      </div>
    </>
  )
}