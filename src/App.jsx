import { useBusinessStore } from './store/useBusinessStore';
import BusinessSetup from './components/BusinessSetup';
import Dashboard from './components/Dashboard';

export default function App() {
  const setupComplete = useBusinessStore((s) => s.setupComplete);
  return setupComplete ? <Dashboard /> : <BusinessSetup />;
}
