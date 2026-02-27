
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Projects from "./pages/Projects";
import Projectoverview from "./pages/Projectoverview";
import Projecttasks from "./pages/Projecttasks";
import Projectdiscussions from "./pages/Projectdiscussions";
import Projectfiles from "./pages/Projectfiles";
import Projectanalytics from "./pages/Projectanalytics";
import Integrations from "./pages/Integrations";
import Settings from "./pages/Settings";
import Settingsprofile from "./pages/Settingsprofile";
import Settingsteam from "./pages/Settingsteam";
import Settingsnotifications from "./pages/Settingsnotifications";
import Settingsbilling from "./pages/Settingsbilling";
import Helpandsupport from "./pages/Helpandsupport";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/projects/:projectId" element={<Projectoverview />} />
      <Route path="/projects/:projectId/tasks" element={<Projecttasks />} />
      <Route path="/projects/:projectId/discussions" element={<Projectdiscussions />} />
      <Route path="/projects/:projectId/files" element={<Projectfiles />} />
      <Route path="/projects/:projectId/analytics" element={<Projectanalytics />} />
      <Route path="/integrations" element={<Integrations />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/settings/profile" element={<Settingsprofile />} />
      <Route path="/settings/team" element={<Settingsteam />} />
      <Route path="/settings/notifications" element={<Settingsnotifications />} />
      <Route path="/settings/billing" element={<Settingsbilling />} />
      <Route path="/help" element={<Helpandsupport />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
