# Learning Coach — Custom Ollama Model

Personal learning coach for finance + tech with M&A / investment banking context. Built from **llama3.2** via Ollama.

---

## 1. Install Ollama

**macOS (Homebrew):**
```bash
brew install ollama
```

**Or download:** [ollama.com](https://ollama.com) → download and install the app.

Check that it’s installed:
```bash
ollama --version
```

---

## 2. Run the Ollama server

The server must be running before you can use any model.

**Option A — App (easiest)**  
Open the **Ollama** app from Applications. It runs in the menu bar and starts the server automatically.

**Option B — Terminal**
```bash
ollama serve
```
Leave this terminal open. The server listens on `http://127.0.0.1:11434`.

---

## 3. Build this model (first time or after editing `Modelfile`)

From this project folder:

```bash
cd "/Users/rushi/Personalized AI Agent"
ollama create learning-coach -f Modelfile
```

This creates (or overwrites) the **learning-coach** model. You only need to run this after install or when you change the Modelfile.

---

## 4. Run this model

With the Ollama server running (step 2), in a **new** terminal:

```bash
ollama run learning-coach
```

Then chat in the interactive session. Type `/bye` or press **Ctrl+D** to exit.

---

## 5. Chat UI (React app)

A simple React chat interface talks to the **learning-coach** model via the Ollama API.

**Install and run:**

```bash
cd "/Users/rushi/Personalized AI Agent"
npm install
npm run dev
```

Open the URL shown (e.g. `http://localhost:5173`) in your browser. Ensure the Ollama server is running (step 2) so the app can reach it.

**Build for production:**

```bash
npm run build
npm run preview
```

---

## Quick reference

| Step              | Command / action                          |
|-------------------|-------------------------------------------|
| Install           | `brew install ollama` or install from ollama.com |
| Start server      | Open Ollama app, or run `ollama serve`    |
| Build model       | `ollama create learning-coach -f Modelfile` |
| Chat (CLI)        | `ollama run learning-coach`               |
| Chat (React UI)   | `npm install` then `npm run dev`         |

The model uses the system prompt and parameters defined in **Modelfile** (finance + tech coach with M&A/IB context).
