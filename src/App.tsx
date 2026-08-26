import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppStateProvider } from './state/AppStateProvider';

import Landing from './screens/Landing';
import Triage from './screens/Triage';
import ImmediateAction from './screens/ImmediateAction';
import Details from './screens/Details';
import Evidence from './screens/Evidence';
import Summary from './screens/Summary';
import Submit from './screens/Submit';
import Tracking from './screens/Tracking';
import ComingSoon from './screens/ComingSoon';

function App() {
  return (
    <AppStateProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/triage" element={<Triage />} />
          <Route path="/immediate-action" element={<ImmediateAction />} />
          <Route path="/details" element={<Details />} />
          <Route path="/evidence" element={<Evidence />} />
          <Route path="/summary" element={<Summary />} />
          <Route path="/submit" element={<Submit />} />
          <Route path="/tracking/:caseId" element={<Tracking />} />
          <Route path="/coming-soon" element={<ComingSoon />} />
        </Routes>
      </BrowserRouter>
    </AppStateProvider>
  );
}

export default App;
