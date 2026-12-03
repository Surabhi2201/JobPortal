import { setAllAdminJobs } from '@/redux/jobSlice';
import { JOB_API_END_POINT } from '@/utils/constant';
import axios from 'axios';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

const useGetAllAdminJobs = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true);

    const refetch = useCallback(async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${JOB_API_END_POINT}/getadminjobs`, {
                withCredentials: true
            });
            if (res.data.success) {
                dispatch(setAllAdminJobs(res.data.jobs));
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }, [dispatch]);

    useEffect(() => {
        refetch();
    }, [refetch]);

    return { loading, refetch };
};

export default useGetAllAdminJobs;
