
const ProtectedRoute = ({ children }) => {
  const token = sessionStorage.getItem("token");

  if (!token) {
    return <useNavigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;