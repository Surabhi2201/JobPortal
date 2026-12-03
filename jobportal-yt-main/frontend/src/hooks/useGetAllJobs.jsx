import { setAllJobs } from '@/redux/jobSlice';
import { JOB_API_END_POINT } from '@/utils/constant';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

const useGetAllJobs = (keyword = "") => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;
        const fetchAllJobs = async () => {
            try {
                setLoading(true);
                const params = new URLSearchParams();
                if (keyword) params.set("keyword", keyword);
                const queryString = params.toString() ? `?${params.toString()}` : "";
                const res = await axios.get(`${JOB_API_END_POINT}/get${queryString}`, {
                    withCredentials: true
                });
                if (active && res.data.success) {
                    dispatch(setAllJobs(res.data.jobs));
                }
            } catch (error) {
                console.log(error);
            } finally {
                if (active) setLoading(false);
            }
        };
        fetchAllJobs();
        return () => {
            active = false;
        };
    }, [dispatch, keyword]);

    return { loading };
};

export default useGetAllJobs;
