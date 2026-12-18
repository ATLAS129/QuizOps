import { useMemo, useState } from "react";
import { Outlet } from "react-router";
import Header from "../components/Header";
import SettingsModal from "../components/SettingsModal";
import { SettingsContext } from "../context/SettingsContext";
import { useTheme } from "../hooks/useTheme";

const MainLayout = ({
  username,
  userId,
}: {
  username: string;
  userId: string;
}) => {
  const { theme, setTheme } = useTheme();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const settingsValue = useMemo(
    () => ({
      openSettings: () => setIsSettingsOpen(true),
    }),
    [],
  );

  return (
    <SettingsContext.Provider value={settingsValue}>
      <Header userId={userId} username={username} theme={theme} />

      <main className="w-full mx-auto min-h-screen px-4 py-3">
        <Outlet />
      </main>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        theme={theme}
        onThemeChange={setTheme}
      />
    </SettingsContext.Provider>
  );
};
export default MainLayout;
