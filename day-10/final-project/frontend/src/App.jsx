
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Building2,
  ClipboardCheck,
  MessageSquareWarning,
  RefreshCw,
  Menu,
  Activity,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  X,
  Sparkles
} from "lucide-react";

import Facilities from "./pages/Facilities";
import Inspections from "./pages/Inspections";
import Complaints from "./pages/Complaints";

import { getDashboardStats } from "./services/api";
import "./App.css";

const styles = `
  .fm-app {
    min-height: 100vh;
    display: flex;
    background: #f4f7fb;
    color: #18263b;
    font-family: Inter, system-ui, sans-serif;
  }

  .fm-sidebar {
    width: 250px;
    min-width: 250px;
    background: #14243a;
    color: white;
    min-height: 100vh;
    padding: 28px 18px;
    display: flex;
    flex-direction: column;
    transition: transform .3s ease;
  }

  .fm-brand {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 8px 35px;
  }

  .fm-brand-icon {
    width: 43px;
    height: 43px;
    display: grid;
    place-items: center;
    border-radius: 13px;
    background: #0d9488;
    color: white;
  }

  .fm-brand h2 {
    margin: 0;
    font-size: 19px;
    font-weight: 750;
    letter-spacing: -.5px;
  }

  .fm-brand span {
    display: block;
    font-size: 11px;
    color: #a8b7ca;
    margin-top: 4px;
  }

  .fm-nav-label {
    color: #8294aa;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.5px;
    padding: 0 12px;
    margin-bottom: 13px;
  }

  .fm-nav {
    display: grid;
    gap: 8px;
  }

  .fm-nav-item {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 13px;
    padding: 13px 14px;
    border: none;
    border-radius: 10px;
    background: transparent;
    color: #b7c5d7;
    text-align: left;
    font-size: 13px;
    font-weight: 550;
    cursor: pointer;
    transition: .2s;
  }

  .fm-nav-item:hover {
    background: #263b55;
    color: white;
  }

  .fm-nav-item.active {
    background: #0d9488;
    color: white;
    box-shadow: 0 5px 15px #0d948844;
  }

  .fm-sidebar-bottom {
    margin-top: auto;
    background: #20344c;
    border: 1px solid #354b64;
    padding: 15px;
    border-radius: 12px;
    display: flex;
    gap: 11px;
    align-items: center;
  }

  .fm-status-dot {
    width: 9px;
    height: 9px;
    background: #34d399;
    border-radius: 50%;
    box-shadow: 0 0 10px #34d399;
  }

  .fm-sidebar-bottom strong {
    display: block;
    font-size: 12px;
  }

  .fm-sidebar-bottom span {
    display: block;
    font-size: 10px;
    color: #a8b7ca;
    margin-top: 4px;
  }

  .fm-main {
    flex: 1;
    min-width: 0;
  }

  .fm-topbar {
    min-height: 82px;
    padding: 16px 35px;
    background: white;
    border-bottom: 1px solid #e8edf4;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
  }

  .fm-top-left {
    display: flex;
    align-items: center;
    gap: 15px;
  }

  .fm-topbar h1 {
    margin: 0;
    font-size: 21px;
    font-weight: 750;
    color: #172b45;
  }

  .fm-topbar p {
    margin: 5px 0 0;
    font-size: 12px;
    color: #8b98a9;
  }

  .fm-menu {
    display: none;
    border: none;
    background: #edf3f7;
    padding: 9px;
    border-radius: 9px;
    cursor: pointer;
  }

  .fm-profile {
    display: flex;
    align-items: center;
    gap: 11px;
  }

  .fm-avatar {
    width: 40px;
    height: 40px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    background: #d9f4ef;
    color: #087e73;
    font-weight: 800;
  }

  .fm-profile strong {
    display: block;
    font-size: 12px;
  }

  .fm-profile span {
    display: block;
    color: #8b98a9;
    font-size: 10px;
    margin-top: 4px;
  }

  .fm-content {
    max-width: 1500px;
    margin: auto;
    padding: 32px 35px;
  }

  .fm-welcome {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    margin-bottom: 27px;
  }

  .fm-welcome h2 {
    margin: 0;
    font-size: 23px;
    color: #172b45;
    font-weight: 750;
  }

  .fm-welcome p {
    color: #8390a2;
    font-size: 13px;
    margin: 8px 0 0;
  }

  .fm-refresh {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 11px 17px;
    background: #0d9488;
    color: white;
    border: none;
    border-radius: 9px;
    font-size: 12px;
    font-weight: 650;
    cursor: pointer;
    transition: .2s;
  }

  .fm-refresh:hover {
    background: #087e73;
    transform: translateY(-1px);
  }

  .fm-stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 18px;
    margin-bottom: 23px;
  }

  .fm-stat-card {
    background: white;
    border: 1px solid #e9eef5;
    border-radius: 15px;
    padding: 21px;
    box-shadow: 0 3px 12px #1e355508;
    transition: .2s;
  }

  .fm-stat-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 9px 25px #1e355510;
  }

  .fm-stat-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .fm-stat-icon {
    width: 43px;
    height: 43px;
    display: grid;
    place-items: center;
    background: #e5f5f2;
    color: #0d9488;
    border-radius: 12px;
  }

  .fm-stat-card h3 {
    font-size: 12px;
    font-weight: 600;
    color: #8390a2;
    margin: 20px 0 8px;
  }

  .fm-stat-value {
    font-size: 29px;
    font-weight: 800;
    letter-spacing: -1px;
    color: #172b45;
  }

  .fm-stat-card p {
    font-size: 11px;
    color: #9aa6b5;
    margin: 9px 0 0;
  }

  .fm-details {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }

  .fm-panel {
    background: white;
    border: 1px solid #e9eef5;
    border-radius: 15px;
    padding: 23px;
    box-shadow: 0 3px 12px #1e355508;
  }

  .fm-panel-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 18px;
    border-bottom: 1px solid #edf1f5;
    margin-bottom: 8px;
  }

  .fm-panel-heading h2 {
    font-size: 15px;
    margin: 0;
    color: #20344c;
  }

  .fm-panel-heading svg {
    color: #0d9488;
  }

  .fm-overview-row,
  .fm-complaint-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 15px 2px;
    border-bottom: 1px solid #f0f3f7;
    font-size: 12px;
    color: #66768b;
  }

  .fm-overview-row:last-child,
  .fm-complaint-row:last-child {
    border-bottom: none;
  }

  .fm-overview-row strong {
    color: #20344c;
    font-size: 14px;
  }

  .fm-complaint-left {
    display: flex;
    align-items: center;
    gap: 11px;
  }

  .fm-complaint-left svg {
    color: #0d9488;
  }

  .fm-complaint-row strong {
    color: #20344c;
    font-size: 14px;
  }

  .fm-loading,
  .fm-error {
    background: white;
    border-radius: 14px;
    padding: 35px;
    text-align: center;
    color: #718096;
    border: 1px solid #e9eef5;
  }

  .fm-error {
    color: #dc5656;
  }

  .fm-overlay {
    display: none;
  }

  @media (max-width: 1100px) {
    .fm-stats {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 760px) {
    .fm-sidebar {
      position: fixed;
      z-index: 100;
      left: 0;
      top: 0;
      bottom: 0;
      width: 260px;
      transform: translateX(-100%);
    }

    .fm-sidebar.open {
      transform: translateX(0);
    }

    .fm-menu {
      display: grid;
      place-items: center;
    }

    .fm-overlay {
      display: block;
      position: fixed;
      inset: 0;
      background: #101b2b88;
      z-index: 90;
      border: none;
    }

    .fm-topbar {
      padding: 15px 18px;
    }

    .fm-content {
      padding: 25px 18px;
    }

    .fm-details {
      grid-template-columns: 1fr;
    }

    .fm-welcome {
      align-items: flex-start;
      flex-direction: column;
    }
  }

  @media (max-width: 480px) {
    .fm-stats {
      grid-template-columns: 1fr;
    }

    .fm-profile > div:last-child {
      display: none;
    }

    .fm-topbar h1 {
      font-size: 18px;
    }

    .fm-welcome h2 {
      font-size: 19px;
    }
  }
`;

function App() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activePage, setActivePage] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getDashboardStats();
      setStats(response.data.data);
    } catch (err) {
      setError("Unable to load dashboard data. Check your backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Facilities", icon: Building2 },
    { name: "Inspections", icon: ClipboardCheck },
    { name: "Complaints", icon: MessageSquareWarning }
  ];

  const facilities = stats?.facilities;
  const inspections = stats?.inspections;
  const complaints = stats?.complaints;

  const cards = [
    {
      title: "Total Facilities",
      value: facilities?.total_facilities ?? 0,
      icon: Building2,
      description: "Registered facilities"
    },
    {
      title: "Total Inspections",
      value: inspections?.total_inspections ?? 0,
      icon: ClipboardCheck,
      description: "Recorded inspections"
    },
    {
      title: "Average Cleanliness",
      value: facilities
        ? `${Number(facilities.average_cleanliness).toFixed(2)}/10`
        : "0/10",
      icon: Activity,
      description: "Overall cleanliness score"
    },
    {
      title: "Total Complaints",
      value: complaints?.total_complaints ?? 0,
      icon: MessageSquareWarning,
      description: "Reported complaints"
    }
  ];

  const goodFacilities = facilities
    ? Math.max(
        0,
        Number(facilities.total_facilities) -
          Number(facilities.poor_facilities) -
          2
      )
    : 0;

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <style>{styles}</style>

      <div className="fm-app">
        {menuOpen && (
          <button
            className="fm-overlay"
            aria-label="Close navigation"
            onClick={closeMenu}
          />
        )}

        <aside className={`fm-sidebar ${menuOpen ? "open" : ""}`}>
          <div className="fm-brand">
            <div className="fm-brand-icon">
              <Building2 size={23} />
            </div>

            <div>
              <h2>FacilityPro</h2>
              <span>Operations Workspace</span>
            </div>

            <button
              onClick={closeMenu}
              aria-label="Close menu"
              style={{
                marginLeft: "auto",
                background: "transparent",
                color: "white",
                border: "none",
                cursor: "pointer"
              }}
            >
              <X size={19} />
            </button>
          </div>

          <p className="fm-nav-label">WORKSPACE</p>

          <nav className="fm-nav">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  className={`fm-nav-item ${
                    activePage === item.name ? "active" : ""
                  }`}
                  onClick={() => {
                    setActivePage(item.name);
                    closeMenu();
                  }}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>

          <div className="fm-sidebar-bottom">
            <div className="fm-status-dot" />
            <div>
              <strong>System Operational</strong>
              <span>Facility services active</span>
            </div>
          </div>
        </aside>

        <main className="fm-main">
          <header className="fm-topbar">
            <div className="fm-top-left">
              <button
                className="fm-menu"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
              >
                <Menu size={21} />
              </button>

              <div>
                <h1>{activePage}</h1>
                <p>Facility Operations / {activePage}</p>
              </div>
            </div>

            <div className="fm-profile">
              <div className="fm-avatar">A</div>
              <div>
                <strong>Administrator</strong>
                <span>Management Portal</span>
              </div>
            </div>
          </header>

          <div className="fm-content">
            {activePage === "Dashboard" && (
              <>
                <section className="fm-welcome">
                  <div>
                    <h2>Good to see you, Administrator!</h2>
                    <p>
                      Monitor your facilities, inspections and service
                      requests from one place.
                    </p>
                  </div>

                  <button
                    className="fm-refresh"
                    onClick={fetchStats}
                    disabled={loading}
                  >
                    <RefreshCw size={16} />
                    {loading ? "Refreshing..." : "Refresh Overview"}
                  </button>
                </section>

                {loading ? (
                  <div className="fm-loading">
                    <RefreshCw
                      size={22}
                      style={{ marginBottom: 10 }}
                    />
                    <div>Loading facility information...</div>
                  </div>
                ) : error ? (
                  <div className="fm-error">{error}</div>
                ) : (
                  <>
                    <section className="fm-stats">
                      {cards.map((card) => {
                        const Icon = card.icon;

                        return (
                          <div className="fm-stat-card" key={card.title}>
                            <div className="fm-stat-top">
                              <div className="fm-stat-icon">
                                <Icon size={22} />
                              </div>
                              <ArrowUpRight
                                size={18}
                                color="#a1b0c1"
                              />
                            </div>

                            <h3>{card.title}</h3>
                            <div className="fm-stat-value">
                              {card.value}
                            </div>
                            <p>{card.description}</p>
                          </div>
                        );
                      })}
                    </section>

                    <section className="fm-details">
                      <div className="fm-panel">
                        <div className="fm-panel-heading">
                          <h2>Facility Performance</h2>
                          <Building2 size={20} />
                        </div>

                        <div className="fm-overview-row">
                          <span>Good Facilities</span>
                          <strong>{goodFacilities}</strong>
                        </div>

                        <div className="fm-overview-row">
                          <span>Average Status Facilities</span>
                          <strong>2</strong>
                        </div>

                        <div className="fm-overview-row">
                          <span>Poor Facilities</span>
                          <strong>{facilities?.poor_facilities ?? 0}</strong>
                        </div>

                        <div className="fm-overview-row">
                          <span>Average Cleanliness</span>
                          <strong>
                            {Number(
                              facilities?.average_cleanliness ?? 0
                            ).toFixed(2)}
                            /10
                          </strong>
                        </div>
                      </div>

                      <div className="fm-panel">
                        <div className="fm-panel-heading">
                          <h2>Complaint Status</h2>
                          <MessageSquareWarning size={20} />
                        </div>

                        <div className="fm-complaint-row">
                          <div className="fm-complaint-left">
                            <Clock size={18} />
                            <span>Pending Complaints</span>
                          </div>
                          <strong>
                            {complaints?.pending_complaints ?? 0}
                          </strong>
                        </div>

                        <div className="fm-complaint-row">
                          <div className="fm-complaint-left">
                            <AlertTriangle size={18} />
                            <span>In Progress</span>
                          </div>
                          <strong>
                            {complaints?.in_progress_complaints ?? 0}
                          </strong>
                        </div>

                        <div className="fm-complaint-row">
                          <div className="fm-complaint-left">
                            <CheckCircle size={18} />
                            <span>Resolved</span>
                          </div>
                          <strong>
                            {complaints?.resolved_complaints ?? 0}
                          </strong>
                        </div>
                      </div>
                    </section>
                  </>
                )}
              </>
            )}

            {activePage === "Facilities" && <Facilities />}
            {activePage === "Inspections" && <Inspections />}
            {activePage === "Complaints" && <Complaints />}
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
