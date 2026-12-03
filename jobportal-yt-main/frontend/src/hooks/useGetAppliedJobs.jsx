import { setAllAppliedJobs } from "@/redux/jobSlice";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const useGetAppliedJobs = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((store) => store.auth);
    const [loading, setLoading] = useState(false);

    const refetch = useCallback(async () => {
        if (!user) return;
        try {
            setLoading(true);
            const res = await axios.get(`${APPLICATION_API_END_POINT}/get`, {
                withCredentials: true
            });
            if (res.data.success) {
                dispatch(setAllAppliedJobs(res.data.application || []));
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }, [dispatch, user]);

    useEffect(() => {
        refetch();
    }, [refetch]);

    return { loading, refetch };
};

export default useGetAppliedJobs;
