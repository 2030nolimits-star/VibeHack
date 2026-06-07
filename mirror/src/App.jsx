import { useState } from 'react'
import ApiKeyModal from './components/ApiKeyModal.jsx'
import OnboardingScreen from './screens/OnboardingScreen.jsx'
import StageScreen from './screens/StageScreen.jsx'
import VerdictScreen from './screens/VerdictScreen.jsx'
import { DEMO_CHARACTERS } from './data/demoCharacters.js'

export default function App() {
  const [screen, setScreen] = useState('auth') // auth | onboarding | stage | verdict
  const [apiKey, setApiKey] = useState('')
  const [isDemoMode, setIsDemoMode] = useState(false)
  const [players, setPlayers] = useState([])
  const [scene, setScene] = useState([])
  const [scenario, setScenario] = useState(null)

  const handleApiKey = (key) => {
    setApiKey(key)
    setScreen('onboarding')
  }

  const handleDemoMode = () => {
    setIsDemoMode(true)
    setPlayers(DEMO_CHARACTERS)
    setScreen('stage')
  }

  const handleGameStart = () => {
    setScreen('stage')
  }

  const handleSceneComplete = (messages, scenarioText) => {
    setScene(messages)
    setScenario(scenarioText)
    setScreen('verdict')
  }

  const handleRunItBack = () => {
    setScene([])
    setScenario(null)
    setScreen('stage')
  }

  const handleStartOver = () => {
    if (isDemoMode) {
      // Demo mode: go back to stage (same characters)
      setScene([])
      setScenario(null)
      setScreen('stage')
    } else {
      setPlayers([])
      setScene([])
      setScenario(null)
      setScreen('onboarding')
    }
  }

  return (
    <div className="min-h-screen bg-mirror-bg text-white">
      {screen === 'auth' && (
        <ApiKeyModal onSubmit={handleApiKey} onDemoMode={handleDemoMode} />
      )}

      {screen === 'onboarding' && (
        <OnboardingScreen
          players={players}
          setPlayers={setPlayers}
          onStart={handleGameStart}
        />
      )}

      {screen === 'stage' && (
        <StageScreen
          players={players}
          apiKey={apiKey}
          onComplete={handleSceneComplete}
        />
      )}

      {screen === 'verdict' && (
        <VerdictScreen
          players={players}
          scene={scene}
          scenario={scenario}
          apiKey={apiKey}
          isDemoMode={isDemoMode}
          onRunItBack={handleRunItBack}
          onStartOver={handleStartOver}
        />
      )}
    </div>
  )
}
