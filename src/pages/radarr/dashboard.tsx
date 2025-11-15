import { useLocation } from "react-router";

export default function Dashboard() {
    const location = useLocation();
    console.log(location, "location");
    return (
        <div>
            <h1>Dashboard</h1>
        </div>
    )
}