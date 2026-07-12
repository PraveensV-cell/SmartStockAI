import Sidebar from "../layout/Sidebar";
import Topbar from "../layout/Topbar";

import "../styles/layout.css";

function Layout({ children }) {
  return (
    <>
      <Sidebar />

      <Topbar />

      <main className="content">

        {children}

      </main>
    </>
  );
}

export default Layout;