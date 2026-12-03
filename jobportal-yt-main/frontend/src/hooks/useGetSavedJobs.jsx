import { setSavedJobs } from "@/redux/jobSlice";
import { setUserSavedJobs } from "@/redux/authSlice";
import { USER_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const useGetSavedJobs = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((store) => store.auth);
    const userId = user?._id;
    const [loading, setLoading] = useState(false);

    const refetch = useCallback(async () => {
        if (!userId) return;
        try {
            setLoading(true);
            const res = await axios.get(`${USER_API_END_POINT}/saved-jobs`, {
                withCredentials: true
            });
            if (res.data.success) {
                const jobs = res.data.savedJobs || [];
                dispatch(setSavedJobs(jobs));
                dispatch(setUserSavedJobs(jobs.map((j) => j._id)));
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }, [dispatch, userId]);

    useEffect(() => {
        refetch();
    }, [refetch]);

    return { loading, refetch };
};

export default useGetSavedJobs;
