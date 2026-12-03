import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import Home from "./components/Home";
import Jobs from "./components/Jobs";
import Browse from "./components/Browse";
import SavedJobs from "./components/SavedJobs";
import Profile from "./components/Profile";
import JobDescription from "./components/JobDescription";
import RecruiterDashboard from "./components/admin/RecruiterDashboard";
import Companies from "./components/admin/Companies";
import CompanyCreate from "./components/admin/CompanyCreate";
import CompanySetup from "./components/admin/CompanySetup";
import AdminJobs from "./components/admin/AdminJobs";
import PostJob from "./components/admin/PostJob";
import EditJob from "./components/admin/EditJob";
import Applicants from "./components/admin/Applicants";
import ProtectedRoute, {
    AuthProtectedRoute,
} from "./components/admin/ProtectedRoute";

const appRouter = createBrowserRouter([
    { path: "/", element: <Home /> },
    { path: "/login", element: <Login /> },
    { path: "/signup", element: <Signup /> },
    { path: "/jobs", element: <Jobs /> },
    { path: "/browse", element: <Browse /> },
    { path: "/description/:id", element: <JobDescription /> },
    {
        path: "/saved",
        element: (
            <AuthProtectedRoute>
                <SavedJobs />
            </AuthProtectedRoute>
        ),
    },
    {
        path: "/profile",
        element: (
            <AuthProtectedRoute>
                <Profile />
            </AuthProtectedRoute>
        ),
    },
    // Recruiter / Admin routes
    {
        path: "/admin/dashboard",
        element: (
            <ProtectedRoute>
                <RecruiterDashboard />
            </ProtectedRoute>
        ),
    },
    {
        path: "/admin/companies",
        element: (
            <ProtectedRoute>
                <Companies />
            </ProtectedRoute>
        ),
    },
    {
        path: "/admin/companies/create",
        element: (
            <ProtectedRoute>
                <CompanyCreate />
            </ProtectedRoute>
        ),
    },
    {
        path: "/admin/companies/:id",
        element: (
            <ProtectedRoute>
                <CompanySetup />
            </ProtectedRoute>
        ),
    },
    {
        path: "/admin/jobs",
        element: (
            <ProtectedRoute>
                <AdminJobs />
            </ProtectedRoute>
        ),
    },
    {
        path: "/admin/jobs/create",
        element: (
            <ProtectedRoute>
                <PostJob />
            </ProtectedRoute>
        ),
    },
    {
        path: "/admin/jobs/:id/edit",
        element: (
            <ProtectedRoute>
                <EditJob />
            </ProtectedRoute>
        ),
    },
    {
        path: "/admin/jobs/:id/applicants",
        element: (
            <ProtectedRoute>
                <Applicants />
            </ProtectedRoute>
        ),
    },
]);

function App() {
    return <RouterProvider router={appRouter} />;
}

export default App;
