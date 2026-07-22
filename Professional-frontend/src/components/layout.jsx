import { Sidebar } from "./sidebar";

export default function Layout({ user }) {
  return (
    <Sidebar user={user} />
  );
}