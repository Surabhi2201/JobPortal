import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUserSavedJobs } from "@/redux/authSlice";
import { setSavedJobs } from "@/redux/jobSlice";

const useSaveJob = () => {
    const { user } = useSelector((store) => store.auth);
    const { savedJobs } = useSelector((store) => store.job);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [savingId, setSavingId] = useState(null);

    const isJobSaved = (jobId) => {
        if (!user || !jobId) return false;
        return (user.savedJobs || []).includes(jobId);
    };

    const toggleSave = async (jobId, e) => {
        if (e) e.stopPropagation();

        if (!user) {
            toast.info("Please sign in to save jobs.");
            navigate("/login");
            return;
        }

        try {
            setSavingId(jobId);
            const res = await axios.post(
                `${USER_API_END_POINT}/saved-jobs/${jobId}`,
                {},
                { withCredentials: true }
            );
            if (res.data.success) {
                dispatch(setUserSavedJobs(res.data.savedJobs));
                if (!res.data.isSaved && Array.isArray(savedJobs)) {
                    dispatch(setSavedJobs(savedJobs.filter((j) => j._id !== jobId)));
                }
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Could not update bookmark.");
        } finally {
            setSavingId(null);
        }
    };

    return { isJobSaved, toggleSave, savingId };
};

export default useSaveJob;
