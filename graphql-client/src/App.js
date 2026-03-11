import { gql } from "@apollo/client";
import { useQuery, useMutation, useLazyQuery } from "@apollo/client/react";
import { useMemo, useState } from "react";

const GET_USERS = gql`
  query {
    users {
      id
      name
      email
    }
  }
`;

const GET_USER = gql`
  query ($id: ID!) {
    user(id: $id) {
      id
      name
      email
    }
  }
`;

const CREATE_USER = gql`
  mutation ($name: String!, $email: String!) {
    createUser(name: $name, email: $email) {
      id
      name
      email
    }
  }
`;

const UPDATE_USER = gql`
  mutation ($id: ID!, $name: String, $email: String) {
    updateUser(id: $id, name: $name, email: $email) {
      id
      name
      email
    }
  }
`;

const DELETE_USER = gql`
  mutation ($id: ID!) {
    deleteUser(id: $id)
  }
`;

export default function App() {
  const { loading, data, refetch } = useQuery(GET_USERS);
  const [createUser, { loading: creating }] = useMutation(CREATE_USER);
  const [updateUser, { loading: updating }] = useMutation(UPDATE_USER);
  const [deleteUser, { loading: deleting }] = useMutation(DELETE_USER);
  const [loadUser, { data: viewData, loading: viewLoading }] = useLazyQuery(
    GET_USER,
    { fetchPolicy: "network-only" }
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const isBusy = creating || updating || deleting;

  const users = useMemo(() => data?.users ?? [], [data]);

  const resetForm = () => {
    setName("");
    setEmail("");
    setEditingId(null);
  };

  const submit = async () => {
    if (!name.trim() || !email.trim()) return;

    if (editingId) {
      await updateUser({
        variables: {
          id: editingId,
          name: name.trim(),
          email: email.trim()
        }
      });
    } else {
      await createUser({
        variables: {
          name: name.trim(),
          email: email.trim()
        }
      });
    }

    resetForm();
    refetch();
  };

  const onEdit = user => {
    setEditingId(user.id);
    setName(user.name);
    setEmail(user.email);
  };

  const onDelete = async id => {
    await deleteUser({ variables: { id } });
    refetch();
  };

  const onView = id => {
    setIsModalOpen(true);
    loadUser({ variables: { id } });
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&display=swap');

        :root {
          --bg: #f4f1ec;
          --card: #ffffff;
          --ink: #1b1b1b;
          --muted: #6b6b6b;
          --accent: #1f7a8c;
          --accent-soft: #e3f2f5;
          --danger: #c94b4b;
          --shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
        }

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: 'Space Grotesk', system-ui, sans-serif;
          color: var(--ink);
          background: radial-gradient(circle at top left, #ffe7d6, transparent 55%),
            radial-gradient(circle at bottom right, #d7f3ff, transparent 50%),
            var(--bg);
        }

        .app {
          min-height: 100vh;
          padding: 48px 24px 72px;
        }

        .shell {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(260px, 340px) 1fr;
          gap: 28px;
        }

        .card {
          background: var(--card);
          border-radius: 20px;
          padding: 24px;
          box-shadow: var(--shadow);
        }

        .title {
          font-size: 28px;
          margin: 0 0 8px;
        }

        .subtitle {
          margin: 0 0 18px;
          color: var(--muted);
          font-size: 14px;
        }

        .form {
          display: grid;
          gap: 12px;
        }

        .input {
          border: 1px solid #e0e0e0;
          border-radius: 12px;
          padding: 12px 14px;
          font-size: 14px;
          font-family: inherit;
        }

        .button {
          border: none;
          border-radius: 12px;
          padding: 12px 16px;
          font-weight: 600;
          cursor: pointer;
          background: var(--accent);
          color: white;
        }

        .button.secondary {
          background: #f0f0f0;
          color: var(--ink);
        }

        .button.ghost {
          background: transparent;
          color: var(--muted);
        }

        .button.danger {
          background: var(--danger);
          color: white;
        }

        .button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .userList {
          display: grid;
          gap: 16px;
        }

        .userCard {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 12px;
          align-items: center;
          padding: 16px;
          border-radius: 16px;
          background: #fafafa;
          border: 1px solid #ededed;
        }

        .userName {
          font-weight: 700;
          font-size: 16px;
          margin-bottom: 2px;
        }

        .userEmail {
          color: var(--muted);
          font-size: 13px;
        }

        .actions {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .modalBackdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.45);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          z-index: 10;
        }

        .modal {
          max-width: 420px;
          width: 100%;
          background: var(--card);
          border-radius: 20px;
          padding: 24px;
          box-shadow: var(--shadow);
        }

        .modalTitle {
          margin: 0 0 8px;
          font-size: 22px;
        }

        .chip {
          display: inline-flex;
          padding: 4px 10px;
          border-radius: 999px;
          background: var(--accent-soft);
          color: var(--accent);
          font-size: 12px;
          font-weight: 600;
        }

        .modalBody {
          margin: 16px 0 20px;
          color: var(--muted);
          font-size: 14px;
          word-break: break-word;
        }

        .footerRow {
          display: flex;
          gap: 8px;
        }

        @media (max-width: 900px) {
          .shell {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="shell">
        <div className="card">
          <h1 className="title">User Studio</h1>
          <p className="subtitle">
            {editingId ? "Update user details" : "Create a new user"}
          </p>

          <div className="form">
            <input
              className="input"
              placeholder="Name"
              value={name}
              onChange={e => setName(e.target.value)}
            />
            <input
              className="input"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button className="button" onClick={submit} disabled={isBusy}>
              {editingId ? "Update" : "Create"}
            </button>
            {editingId ? (
              <button className="button secondary" onClick={resetForm}>
                Cancel Edit
              </button>
            ) : null}
          </div>
        </div>

        <div className="card">
          <h2 className="title">Users</h2>
          <p className="subtitle">Manage, view, edit, and delete records.</p>

          <div className="userList">
            {users.map(user => (
              <div key={user.id} className="userCard">
                <div>
                  <div className="userName">{user.name}</div>
                  <div className="userEmail">{user.email}</div>
                </div>
                <div className="actions">
                  <button
                    className="button secondary"
                    onClick={() => onView(user.id)}
                  >
                    View
                  </button>
                  <button
                    className="button ghost"
                    onClick={() => onEdit(user)}
                  >
                    Edit
                  </button>
                  <button
                    className="button danger"
                    onClick={() => onDelete(user.id)}
                    disabled={isBusy}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {isModalOpen ? (
        <div className="modalBackdrop" onClick={closeModal}>
          <div className="modal" onClick={event => event.stopPropagation()}>
            <div className="chip">User Detail</div>
            <h3 className="modalTitle">
              {viewLoading ? "Loading..." : viewData?.user?.name || "Unknown"}
            </h3>
            <div className="modalBody">
              {viewLoading
                ? "Fetching email..."
                : viewData?.user?.email || "No email found."}
            </div>
            <div className="footerRow">
              <button className="button" onClick={closeModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
