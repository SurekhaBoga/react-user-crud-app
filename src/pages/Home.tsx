import UserForm from "../components/UserForm";
import UserList from "../components/UserList";

const Home = () => {
  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      <h1>User Management</h1>
      <UserForm onUserCreated={() => window.location.reload()} />
      <UserList />
    </div>
  );
};

export default Home;
