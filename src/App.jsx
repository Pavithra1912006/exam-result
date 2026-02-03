import { useState } from 'react'
import './App.css'

function ResultPage({ onBack }) {
  return (
    <div className="result-container">
      <div className="result-card">
        <h1>🎉 April Fool's! 🎉</h1>
        <div className="emoji-rain">
          <span>😂</span><span>🤡</span><span>🎭</span><span>🎪</span>
        </div>
        <h2>Your "Results" 📊</h2>
        <div className="fake-results">
          <p>🏆 Mathematics: 💯%</p>
          <p>🔬 Physics: 🚀 Infinity</p>
          <p>💻 Programming: 🎯 Perfect++</p>
          <p>📚 English: 🌟 Legendary</p>
        </div>
        <p className="april-fool">Just kidding! 😄 Happy April Fool's Day!</p>
        <button onClick={onBack} className="back-btn">Back to Login 🔙</button>
      </div>
    </div>
  )
}

function App() {
  const [studentId, setStudentId] = useState('')
  const [password, setPassword] = useState('')
  const [showResults, setShowResults] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()
    setShowResults(true)
  }

  if (showResults) {
    return <ResultPage onBack={() => setShowResults(false)} />
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Sri Eshwar college of engineering Semester exam result</h1>
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <input
              type="text"
              placeholder="Register Number"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              required
            />
          </div>
          
          <div className="input-group">
            <input
              type="date"
              placeholder="Date of Birth"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="login-btn">
            View Results
          </button>
        </form>
      </div>
    </div>
  )
}

export default App
