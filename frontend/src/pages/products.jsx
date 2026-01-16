import { useNavigate } from "react-router-dom";

export default function Products() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await fetch("http://localhost:3000/auth/logout", {
      method: "POST",
      credentials: "include",
    });

    navigate("/");
    window.location.reload();
  };

  return (
    <div>
      <h1>Products Page</h1>
      <p>This is a protected route.</p>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
