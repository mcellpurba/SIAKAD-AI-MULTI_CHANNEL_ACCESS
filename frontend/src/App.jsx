import { useState } from "react";
import "./App.css";

function App() {

  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Halo 👋 Saya AI Akademik. Ada yang bisa saya bantu?"
    }
  ]);

  async function sendQuestion() {

    if(question.trim() === "") return;

    // tampilkan pertanyaan user
    const userMessage = {
      sender: "user",
      text: question
    };

    setMessages((prev) => [...prev, userMessage]);

    // request ke backend
    const response = await fetch(
      "http://127.0.0.1:8000/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question: question
        })
      }
    );

    const data = await response.json();

    // tampilkan jawaban AI
    const aiMessage = {
      sender: "ai",
      text: data.answer
    };

    setMessages((prev) => [...prev, aiMessage]);

    setQuestion("");
  }

  return (

    <div className="layout">

      {/* Sidebar */}
      <div className="sidebar">

        <h2>SIAKAD AI</h2>

        <ul>
          <li>Dashboard</li>
          <li>Jadwal</li>
          <li>Nilai</li>
          <li>Pengumuman</li>
          <li>Chatbot</li>
        </ul>

      </div>

      {/* Main */}
      <div className="main">

        <h1>Dashboard Akademik</h1>

        {/* Cards */}
        <div className="cards">

          <div className="card blue">
            <h3>3</h3>
            <p>Jadwal Hari Ini</p>
          </div>

          <div className="card green">
            <h3>3.72</h3>
            <p>IPK</p>
          </div>

          <div className="card orange">
            <h3>5</h3>
            <p>Pengumuman</p>
          </div>

        </div>

        {/* Jadwal */}
        <div className="schedule">

          <h2>Jadwal Hari Ini</h2>

          <table>

            <tr>
              <th>Mata Kuliah</th>
              <th>Jam</th>
            </tr>

            <tr>
              <td>Pemrograman Web</td>
              <td>08.00</td>
            </tr>

            <tr>
              <td>Basis Data</td>
              <td>10.00</td>
            </tr>

          </table>

        </div>

        {/* Chatbot */}
        <div className="chatbox">

          <h2>Chatbot Akademik</h2>

          <div className="messages">

            {messages.map((msg, index) => (

              <div
                key={index}
                className={
                  msg.sender === "user"
                  ? "message user"
                  : "message ai"
                }
              >
                {msg.text}
              </div>

            ))}

          </div>

          <div className="input-area">

            <input
              type="text"
              placeholder="Tanyakan sesuatu..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />

            <button onClick={sendQuestion}>
              Kirim
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

export default App;