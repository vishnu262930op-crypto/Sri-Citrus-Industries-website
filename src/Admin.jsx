
import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import {
  LogOut,
  RefreshCw,
  Mail,
  Phone,
  Calendar,
  Search,
  MessageSquare,
  Users,
  Eye,
  X,
  Trash2,
} from "lucide-react";
import "./Admin.css";

export default function Admin() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [enquiries, setEnquiries] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const getCustomerName = (item) =>
    item.customer_name || item.name || "Unknown";

  // AUTHENTICATION
  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;
      if (error) setError(error.message);
      setSession(data?.session ?? null);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession);
      }
    );

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  // ADMIN LOGIN
  async function signIn(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    }
  }

  // LOAD ENQUIRIES
  async function loadEnquiries() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setEnquiries(data || []);
    }

    setLoading(false);
  }

  useEffect(() => {
    if (session) {
      loadEnquiries();
    } else {
      setEnquiries([]);
    }
  }, [session]);

  // DELETE ENQUIRY
  async function deleteEnquiry(item) {
    const customerName = getCustomerName(item);

    const confirmed = window.confirm(
      `Are you sure you want to permanently delete the enquiry from ${customerName}?`
    );

    if (!confirmed) return;

    setDeletingId(item.id);
    setError("");

    const { error } = await supabase
      .from("enquiries")
      .delete()
      .eq("id", item.id);

    if (error) {
      setError("Unable to delete enquiry: " + error.message);
    } else {
      setEnquiries((previous) =>
        previous.filter((enquiry) => enquiry.id !== item.id)
      );

      if (selectedEnquiry?.id === item.id) {
        setSelectedEnquiry(null);
      }
    }

    setDeletingId(null);
  }

  // SIGN OUT
  async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) setError(error.message);
  }

  // SEARCH
  const filteredEnquiries = enquiries.filter((item) => {
    const text = search.toLowerCase();

    return (
      getCustomerName(item).toLowerCase().includes(text) ||
      (item.email || "").toLowerCase().includes(text) ||
      (item.phone || "").toLowerCase().includes(text) ||
      (item.subject || "").toLowerCase().includes(text) ||
      (item.message || "").toLowerCase().includes(text)
    );
  });

  // LOADING SCREEN
  if (loading && !session) {
    return <div className="admin-loading">Loading admin panel...</div>;
  }

  // LOGIN PAGE
  if (!session) {
    return (
      <main className="admin-login-page">
        <form className="admin-login-card" onSubmit={signIn}>
          <div className="admin-login-logo">
            <img src="/images/logo.jpeg" alt="Sri Citrus Industries Logo" />
          </div>

          <div className="admin-eyebrow">SRI CITRUS INDUSTRIES</div>

          <h1>
            Welcome <span>Back.</span>
          </h1>

          <p>Sign in to manage your customer enquiries.</p>

          <label>Email address</label>
          <input
            type="email"
            placeholder="Admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="admin-error">{error}</p>}

          <button className="admin-primary-btn" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "SIGN IN"}
          </button>

          <small className="admin-login-foot">SECURE ADMIN ACCESS</small>
        </form>
      </main>
    );
  }

  // DASHBOARD
  return (
    <main className="admin-dashboard">
      <header className="admin-topbar">
        <div className="admin-brand">
          <div className="admin-logo">SC<span>.</span></div>
          <div>
            <h2>SRI CITRUS <span>ADMIN</span></h2>
            <small>MANAGEMENT PORTAL</small>
          </div>
        </div>

        <div className="admin-top-actions">
          <button onClick={loadEnquiries} disabled={loading}>
            <RefreshCw size={16} />
            Refresh
          </button>

          <button onClick={signOut}>
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </header>

      <section className="admin-welcome">
        <div>
          <div className="admin-eyebrow">OVERVIEW / ENQUIRIES</div>
          <h1>Enquiry <span>Dashboard.</span></h1>
          <p>Manage and review messages received from your website.</p>
        </div>
      </section>

      <section className="admin-stats">
        <div className="admin-stat-card">
          <div className="admin-stat-icon"><Users /></div>
          <span>TOTAL ENQUIRIES</span>
          <strong>{enquiries.length}</strong>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon"><MessageSquare /></div>
          <span>SEARCH RESULTS</span>
          <strong>{filteredEnquiries.length}</strong>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon"><Mail /></div>
          <span>ADMIN ACCOUNT</span>
          <strong className="admin-account-value">ACTIVE</strong>
        </div>
      </section>

      <section className="admin-enquiry-section">
        <div className="admin-section-heading">
          <div>
            <div className="admin-eyebrow">CUSTOMER MESSAGES</div>
            <h2>All <span>Enquiries.</span></h2>
          </div>

          <div className="admin-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search enquiries..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {error && <p className="admin-error">{error}</p>}

        {loading ? (
          <p className="admin-empty">Loading enquiries...</p>
        ) : filteredEnquiries.length === 0 ? (
          <p className="admin-empty">No matching enquiries found.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>CUSTOMER</th>
                  <th>EMAIL ADDRESS</th>
                  <th>PHONE</th>
                  <th>SUBJECT</th>
                  <th>DATE RECEIVED</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredEnquiries.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong className="admin-table-name">
                        {getCustomerName(item)}
                      </strong>
                    </td>

                    <td>{item.email || "—"}</td>
                    <td>{item.phone || "—"}</td>
                    <td>{item.subject || "—"}</td>

                    <td>
                      {item.created_at
                        ? new Date(item.created_at).toLocaleDateString()
                        : "—"}
                    </td>

                    <td>
                      <div className="admin-row-actions">
                        <button
                          className="admin-view-btn"
                          onClick={() => setSelectedEnquiry(item)}
                        >
                          <Eye size={14} />
                          View
                        </button>

                        <button
                          className="admin-delete-btn"
                          onClick={() => deleteEnquiry(item)}
                          disabled={deletingId === item.id}
                        >
                          <Trash2 size={14} />
                          {deletingId === item.id ? "Deleting..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selectedEnquiry && (
        <div
          className="admin-modal-overlay"
          onClick={() => setSelectedEnquiry(null)}
        >
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <div>
                <span className="admin-eyebrow">CUSTOMER MESSAGE</span>
                <h2>{getCustomerName(selectedEnquiry)}</h2>
              </div>

              <button
                className="admin-modal-close"
                onClick={() => setSelectedEnquiry(null)}
                aria-label="Close message"
              >
                <X size={20} />
              </button>
            </div>

            <div className="admin-modal-details">
              <p><Mail size={15} /><strong>Email:</strong> {selectedEnquiry.email || "—"}</p>
              <p><Phone size={15} /><strong>Phone:</strong> {selectedEnquiry.phone || "—"}</p>
              <p><MessageSquare size={15} /><strong>Subject:</strong> {selectedEnquiry.subject || "—"}</p>
              <p>
                <Calendar size={15} />
                <strong>Date:</strong>{" "}
                {selectedEnquiry.created_at
                  ? new Date(selectedEnquiry.created_at).toLocaleString()
                  : "—"}
              </p>
            </div>

            <div className="admin-modal-message">
              <span className="admin-card-label">MESSAGE</span>
              <p>{selectedEnquiry.message || "No message provided."}</p>
            </div>

            <button
              className="admin-delete-btn"
              onClick={() => deleteEnquiry(selectedEnquiry)}
              disabled={deletingId === selectedEnquiry.id}
            >
              <Trash2 size={15} />
              {deletingId === selectedEnquiry.id ? "Deleting..." : "Delete Enquiry"}
            </button>
          </div>
        </div>
      )}

      <footer className="admin-footer">
        SRI CITRUS INDUSTRIES
        <span>•</span>
        ADMIN PORTAL
      </footer>
    </main>
  );
}
