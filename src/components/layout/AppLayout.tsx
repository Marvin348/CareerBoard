import { Outlet } from "react-router-dom";
import Header from "./Header";

const AppLayout = () => {
  return (
    <div className="max-w-[1400px] mx-auto px-8">
      <div className="pt-4">
        <Header />
      </div>
      <div className="font-bold">SIDEBAR</div>
      <main>
        <Outlet />
      </main>
    </div>
  );
};
export default AppLayout;
